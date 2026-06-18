"use client";

import { useEffect, useState } from "react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);

  const [student, setStudent] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Paid");

  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedPayments = localStorage.getItem("payments");

    if (savedPayments) {
      setPayments(JSON.parse(savedPayments));
    } else {
      const defaultPayments = [
        {
          student: "Rahul Sharma",
          amount: "5000",
          status: "Paid",
        },
        {
          student: "Amit Verma",
          amount: "6000",
          status: "Pending",
        },
      ];

      setPayments(defaultPayments);

      localStorage.setItem(
        "payments",
        JSON.stringify(defaultPayments)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "payments",
      JSON.stringify(payments)
    );
  }, [payments]);

  const addOrUpdatePayment = () => {
    if (!student || !amount) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updatedPayments = [...payments];

      updatedPayments[editIndex] = {
        student,
        amount,
        status,
      };

      setPayments(updatedPayments);
      setEditIndex(null);
    } else {
      const newPayment = {
        student,
        amount,
        status,
      };

      setPayments([...payments, newPayment]);
    }

    setStudent("");
    setAmount("");
    setStatus("Paid");
  };

  const editPayment = (index: number) => {
    const payment = payments[index];

    setStudent(payment.student);
    setAmount(payment.amount);
    setStatus(payment.status);

    setEditIndex(index);
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Payments Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">
          {editIndex !== null
            ? "Edit Payment"
            : "Add Payment"}
        </h2>

        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Student Name"
            value={student}
            onChange={(e) => setStudent(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-3 rounded"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-3 rounded"
          >
            <option>Paid</option>
            <option>Pending</option>
          </select>

          <button
            onClick={addOrUpdatePayment}
            className="bg-blue-600 text-white p-3 rounded"
          >
            {editIndex !== null
              ? "Update Payment"
              : "Add Payment"}
          </button>
        </div>
      </div>

      <div className="bg-white text-black p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Student</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Status</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment, index) => (
              <tr key={index}>
                <td>{payment.student}</td>
                <td>₹{payment.amount}</td>
                <td>{payment.status}</td>

                <td className="space-x-2">
                  <button
                    onClick={() =>
                      editPayment(index)
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      setPayments(
                        payments.filter(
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