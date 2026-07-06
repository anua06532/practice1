import React, { useState } from "react";
import "./Attendance.css";
import "../App.css";
function Attendance() {
  // Initial State
  const initialAttendance = true;

  // State Variables
  const [isPresent, setIsPresent] = useState(initialAttendance);
  const [toggleCount, setToggleCount] = useState(0);

  // Student Name
  const studentName = "Anand";

  // Toggle Attendance
  const handleToggle = () => {
    setIsPresent((prevStatus) => !prevStatus);
    setToggleCount((prevCount) => prevCount + 1);
  };

  // Reset Everything
  const handleReset = () => {
    setIsPresent(initialAttendance);
    setToggleCount(0);
  };

  return (
    <div className="container">
      <h1>Student Attendance App</h1>

      <div className="card">
        <h2>Student Name</h2>
        <p>{studentName}</p>

        <h2>Attendance Status</h2>

        <p
          className={
            isPresent ? "present status" : "absent status"
          }
        >
          {isPresent ? "Present ✅" : "Absent ❌"}
        </p>

        <h3>Total Toggles</h3>
        <p>{toggleCount}</p>

        <button onClick={handleToggle}>
          Toggle Attendance
        </button>

        <button
          className="reset-btn"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Attendance;