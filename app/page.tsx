"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [studentCount, setStudentCount] = useState(0);
  const [roomCount, setRoomCount] = useState(0);
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [expenseTotal, setExpenseTotal] = useState(0);
  const [complaintCount, setComplaintCount] = useState(0);

  useEffect(() => {
    const students = JSON.parse(
      localStorage.getItem("students") || "[]"
    );

    const rooms = JSON.parse(
      localStorage.getItem("rooms") || "[]"
    );

    const payments = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const expenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    const complaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    setStudentCount(students.length);
    setRoomCount(rooms.length);
    setComplaintCount(complaints.length);

    const totalPayments = payments.reduce(
      (sum: number, item: any) =>
        sum + Number(item.amount),
      0
    );

    const totalExpenses = expenses.reduce(
      (sum: number, item: any) =>
        sum + Number(item.amount),
      0
    );

    setPaymentTotal(totalPayments);
    setExpenseTotal(totalExpenses);
  }, []);

  const profit = paymentTotal - expenseTotal;

  return (
    <main className="p-6 text-black">
      <h1 className="text-4xl font-bold mb-8">
        Hostel Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Students
          </h3>
          <p className="text-4xl font-bold mt-2">
            {studentCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Rooms
          </h3>
          <p className="text-4xl font-bold mt-2">
            {roomCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Complaints
          </h3>
          <p className="text-4xl font-bold mt-2">
            {complaintCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Revenue
          </h3>
          <p className="text-4xl font-bold text-green-600 mt-2">
            ₹{paymentTotal}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Expenses
          </h3>
          <p className="text-4xl font-bold text-red-600 mt-2">
            ₹{expenseTotal}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Profit
          </h3>
          <p className="text-4xl font-bold text-blue-600 mt-2">
            ₹{profit}
          </p>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Quick Summary
        </h2>

        <ul className="space-y-2">
          <li>
            👨‍🎓 Students Registered: {studentCount}
          </li>
          <li>
            🏠 Rooms Available: {roomCount}
          </li>
          <li>
            💰 Revenue Generated: ₹{paymentTotal}
          </li>
          <li>
            💸 Expenses: ₹{expenseTotal}
          </li>
          <li>
            📈 Net Profit: ₹{profit}
          </li>
          <li>
            ⚠️ Complaints: {complaintCount}
          </li>
        </ul>
      </div>
    </main>
  );
}