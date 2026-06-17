import React, { useState } from "react";
import "./App.css";

function App() {
  const studentsData = [
    { id: 1, name: "John", batch: "Batch A" },
    { id: 2, name: "Emma", batch: "Batch A" },
    { id: 3, name: "David", batch: "Batch B" },
    { id: 4, name: "Sophia", batch: "Batch B" },
  ];

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const markAttendance = (student, status) => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    const existing = attendanceRecords.find(
      (record) =>
        record.studentId === student.id &&
        record.date === selectedDate
    );

    if (existing) {
      setAttendanceRecords(
        attendanceRecords.map((record) =>
          record.studentId === student.id &&
          record.date === selectedDate
            ? { ...record, status }
            : record
        )
      );
    } else {
      setAttendanceRecords([
        ...attendanceRecords,
        {
          studentId: student.id,
          studentName: student.name,
          batch: student.batch,
          date: selectedDate,
          status,
        },
      ]);
    }
  };

  const filteredStudents =
    selectedBatch === "All"
      ? studentsData
      : studentsData.filter(
          (student) => student.batch === selectedBatch
        );

  const calculateAttendance = (studentId) => {
    const records = attendanceRecords.filter(
      (record) => record.studentId === studentId
    );

    if (records.length === 0) return 0;

    const presentCount = records.filter(
      (record) => record.status === "Present"
    ).length;

    return ((presentCount / records.length) * 100).toFixed(2);
  };

  return (
    <div className="container">
      <h1>Trainer Session Attendance Dashboard</h1>

      <div className="controls">
        <div>
          <label>Select Date: </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div>
          <label>Select Batch: </label>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option>All</option>
            <option>Batch A</option>
            <option>Batch B</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Batch</th>
            <th>Attendance</th>
            <th>Percentage</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.batch}</td>

              <td>
                <button
                  className="present"
                  onClick={() =>
                    markAttendance(student, "Present")
                  }
                >
                  Present
                </button>

                <button
                  className="absent"
                  onClick={() =>
                    markAttendance(student, "Absent")
                  }
                >
                  Absent
                </button>
              </td>

              <td>{calculateAttendance(student.id)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Attendance Records</h2>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Batch</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendanceRecords
            .filter(
              (record) =>
                selectedBatch === "All" ||
                record.batch === selectedBatch
            )
            .map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.studentName}</td>
                <td>{record.batch}</td>
                <td>{record.status}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;