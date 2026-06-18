"use client";

import { useEffect, useState } from "react";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("expenses");

    if (saved) {
      setExpenses(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    setExpenses([
      ...expenses,
      {
        title,
        amount,
      },
    ]);

    setTitle("");
    setAmount("");
  };

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Expense Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Expense Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded w-full mb-3"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-3 rounded w-full mb-3"
        />

        <button
          onClick={addExpense}
          className="bg-blue-600 text-white p-3 rounded"
        >
          Add Expense
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-bold">
          Total Expense: ₹{totalExpense}
        </h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((item, index) => (
              <tr key={index}>
                <td>{item.title}</td>
                <td>₹{item.amount}</td>

                <td>
                  <button
                    onClick={() =>
                      setExpenses(
                        expenses.filter(
                          (_, i) => i !== index
                        )
                      )
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}