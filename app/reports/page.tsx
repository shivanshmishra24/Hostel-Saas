"use client";

import { useEffect, useState } from "react";

export default function ReportsPage() {
  const [students, setStudents] = useState(0);
  const [rooms, setRooms] = useState(0);
  const [payments, setPayments] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [complaints, setComplaints] = useState(0);

  useEffect(() => {
    const studentData = JSON.parse(
      localStorage.getItem("students") || "[]"
    );

    const roomData = JSON.parse(
      localStorage.getItem("rooms") || "[]"
    );

    const paymentData = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const expenseData = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    const complaintData = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    setStudents(studentData.length);
    setRooms(roomData.length);
    setComplaints(complaintData.length);

    const totalPayments = paymentData.reduce(
      (sum: number, item: any) =>
        sum + Number(item.amount),
      0
    );

    const totalExpenses = expenseData.reduce(
      (sum: number, item: any) =>
        sum + Number(item.amount),
      0
    );

    setPayments(totalPayments);
    setExpenses(totalExpenses);
  }, []);

  const profit = payments - expenses;

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Reports & Analytics
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Total Students</h3>
          <p className="text-3xl font-bold">
            {students}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Total Rooms</h3>
          <p className="text-3xl font-bold">
            {rooms}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Total Complaints</h3>
          <p className="text-3xl font-bold">
            {complaints}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ₹{payments}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Total Expenses</h3>
          <p className="text-3xl font-bold text-red-600">
            ₹{expenses}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3>Profit</h3>
          <p className="text-3xl font-bold text-blue-600">
            ₹{profit}
          </p>
        </div>

      </div>
    </div>
  );
}