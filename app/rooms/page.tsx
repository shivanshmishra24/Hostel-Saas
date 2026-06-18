"use client";

import { useEffect, useState } from "react";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [roomNo, setRoomNo] = useState("");
  const [capacity, setCapacity] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedRooms = localStorage.getItem("rooms");

    if (savedRooms) {
      setRooms(JSON.parse(savedRooms));
    } else {
      const defaultRooms = [
        {
          roomNo: "101",
          capacity: "3",
          occupied: "2",
        },
        {
          roomNo: "102",
          capacity: "4",
          occupied: "1",
        },
      ];

      setRooms(defaultRooms);

      localStorage.setItem(
        "rooms",
        JSON.stringify(defaultRooms)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "rooms",
      JSON.stringify(rooms)
    );
  }, [rooms]);

  const addOrUpdateRoom = () => {
    if (!roomNo || !capacity) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updatedRooms = [...rooms];

      updatedRooms[editIndex] = {
        ...updatedRooms[editIndex],
        roomNo,
        capacity,
      };

      setRooms(updatedRooms);
      setEditIndex(null);
    } else {
      const newRoom = {
        roomNo,
        capacity,
        occupied: "0",
      };

      setRooms([...rooms, newRoom]);
    }

    setRoomNo("");
    setCapacity("");
  };

  const editRoom = (index: number) => {
    const room = rooms[index];

    setRoomNo(room.roomNo);
    setCapacity(room.capacity);

    setEditIndex(index);
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Rooms Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">
          {editIndex !== null
            ? "Edit Room"
            : "Add Room"}
        </h2>

        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Room Number"
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="border p-3 rounded"
          />

          <button
            onClick={addOrUpdateRoom}
            className="bg-blue-600 text-white p-3 rounded"
          >
            {editIndex !== null
              ? "Update Room"
              : "Add Room"}
          </button>
        </div>
      </div>

      <div className="bg-white text-black p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Room No</th>
              <th className="text-left">Capacity</th>
              <th className="text-left">Occupied</th>
              <th className="text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((room, index) => (
              <tr key={index}>
                <td>{room.roomNo}</td>
                <td>{room.capacity}</td>
                <td>{room.occupied}</td>

                <td className="space-x-2">
                  <button
                    onClick={() =>
                      editRoom(index)
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      setRooms(
                        rooms.filter(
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