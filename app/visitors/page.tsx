"use client";

import { useEffect, useState } from "react";

export default function VisitorsPage() {
  const [visitors, setVisitors] = useState<any[]>([]);

  const [visitorName, setVisitorName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const savedVisitors =
      localStorage.getItem("visitors");

    if (savedVisitors) {
      setVisitors(JSON.parse(savedVisitors));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "visitors",
      JSON.stringify(visitors)
    );
  }, [visitors]);

  const addVisitor = () => {
    if (
      !visitorName ||
      !studentName ||
      !mobile
    ) {
      alert("Please fill all fields");
      return;
    }

    const newVisitor = {
      visitorName,
      studentName,
      mobile,
    };

    setVisitors([...visitors, newVisitor]);

    setVisitorName("");
    setStudentName("");
    setMobile("");
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Visitor Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Visitor Name"
            value={visitorName}
            onChange={(e) =>
              setVisitorName(e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) =>
              setStudentName(e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) =>
              setMobile(e.target.value)
            }
            className="border p-3 rounded"
          />

          <button
            onClick={addVisitor}
            className="bg-blue-600 text-white p-3 rounded"
          >
            Add Visitor
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th>Visitor</th>
              <th>Student</th>
              <th>Mobile</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {visitors.map((item, index) => (
              <tr key={index}>
                <td>{item.visitorName}</td>
                <td>{item.studentName}</td>
                <td>{item.mobile}</td>

                <td>
                  <button
                    onClick={() =>
                      setVisitors(
                        visitors.filter(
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