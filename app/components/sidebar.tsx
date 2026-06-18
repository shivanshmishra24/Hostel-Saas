"use client";

import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-700 text-white px-3 py-2 rounded"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static
          top-0 left-0
          h-screen
          w-64
          bg-blue-700
          text-white
          p-5
          transform
          transition-transform
          duration-300
          z-40
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        <h1 className="text-2xl font-bold mb-8">
          Hostel SaaS
        </h1>

        <ul className="space-y-4">
          <li>
            <Link href="/">Dashboard</Link>
          </li>

          <li>
            <Link href="/students">Students</Link>
          </li>

          <li>
            <Link href="/rooms">Rooms</Link>
          </li>

          <li>
            <Link href="/payments">Payments</Link>
          </li>

          <li>
            <Link href="/complaints">Complaints</Link>
          </li>

          <li>
            <Link href="/visitors">Visitors</Link>
          </li>

          <li>
            <Link href="/expenses">Expenses</Link>
          </li>

          <li>
            <Link href="/reports">Reports</Link>
          </li>

          <li>
            <Link href="/notices">Notices</Link>
          </li>
        </ul>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded mt-8 w-full"
        >
          Logout
        </button>
      </aside>
    </>
  );
}