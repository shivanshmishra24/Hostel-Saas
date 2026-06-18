"use client";

import { useEffect, useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [mobile, setMobile] = useState("");
  const [search, setSearch] = useState("");

  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedStudents = localStorage.getItem("students");

    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      const defaultStudents = [
        {
          name: "Rahul Sharma",
          room: "101",
          mobile: "9876543210",
        },
        {
          name: "Amit Verma",
          room: "102",
          mobile: "9876543211",
        },
      ];

      setStudents(defaultStudents);

      localStorage.setItem(
        "students",
        JSON.stringify(defaultStudents)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );
  }, [students]);

  const addOrUpdateStudent = () => {
    if (!name || !room || !mobile) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updatedStudents = [...students];

      updatedStudents[editIndex] = {
        name,
        room,
        mobile,
      };

      setStudents(updatedStudents);
      setEditIndex(null);
    } else {
      const newStudent = {
        name,
        room,
        mobile,
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setRoom("");
    setMobile("");
  };

  const editStudent = (index: number) => {
    const student = students[index];

    setName(student.name);
    setRoom(student.room);
    setMobile(student.mobile);

    setEditIndex(index);
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Students Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">
          {editIndex !== null
            ? "Edit Student"
            : "Add Student"}
        </h2>

        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Room Number"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="border p-3 rounded"
          />

          <button
            onClick={addOrUpdateStudent}
            className="bg-blue-600 text-white p-3 rounded"
          >
            {editIndex !== null
              ? "Update Student"
              : "Add Student"}
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded w-full"
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Name</th>
              <th className="text-left">Room</th>
              <th className="text-left">Mobile</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {students
              .filter((student) =>
                student.name
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td>{student.room}</td>
                  <td>{student.mobile}</td>

                  <td className="space-x-2">
                    <button
                      onClick={() =>
                        editStudent(index)
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        setStudents(
                          students.filter(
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