"use client";

import { useEffect, useState } from "react";

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<any[]>([]);

  const [studentName, setStudentName] = useState("");
  const [complaint, setComplaint] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    const savedComplaints =
      localStorage.getItem("complaints");

    if (savedComplaints) {
      setComplaints(JSON.parse(savedComplaints));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "complaints",
      JSON.stringify(complaints)
    );
  }, [complaints]);

  const addComplaint = () => {
    if (!studentName || !complaint) {
      alert("Please fill all fields");
      return;
    }

    const newComplaint = {
      studentName,
      complaint,
      status,
    };

    setComplaints([...complaints, newComplaint]);

    setStudentName("");
    setComplaint("");
    setStatus("Pending");
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Complaints Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Add Complaint
        </h2>

        <div className="grid gap-4">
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
            placeholder="Complaint"
            value={complaint}
            onChange={(e) =>
              setComplaint(e.target.value)
            }
            className="border p-3 rounded"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border p-3 rounded"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <button
            onClick={addComplaint}
            className="bg-blue-600 text-white p-3 rounded"
          >
            Add Complaint
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Student</th>
              <th className="text-left">Complaint</th>
              <th className="text-left">Status</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item, index) => (
              <tr key={index}>
                <td>{item.studentName}</td>
                <td>{item.complaint}</td>
                <td>{item.status}</td>

                <td>
                  <button
                    onClick={() =>
                      setComplaints(
                        complaints.filter(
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