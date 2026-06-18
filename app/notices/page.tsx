"use client";

import { useEffect, useState } from "react";

export default function NoticesPage() {
  const [notices, setNotices] = useState<any[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("notices");

    if (saved) {
      setNotices(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notices",
      JSON.stringify(notices)
    );
  }, [notices]);

  const addNotice = () => {
    if (!title) {
      alert("Enter Notice");
      return;
    }

    setNotices([
      ...notices,
      {
        title,
        date: new Date().toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
}),
      },
    ]);

    setTitle("");
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Notice Board
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Enter Notice"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded w-full mb-3"
        />

        <button
          onClick={addNotice}
          className="bg-blue-600 text-white p-3 rounded"
        >
          Add Notice
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th>Notice</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {notices.map((notice, index) => (
              <tr key={index}>
                <td>{notice.title}</td>
                <td>{notice.date}</td>

                <td>
                  <button
                    onClick={() =>
                      setNotices(
                        notices.filter(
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