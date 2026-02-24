import React from "react";

function Header() {
  return (
    <header
      style={{
        padding: "16px 24px",
        background: "#1f2937",
        color: "white",
        borderBottom: "4px solid #22c55e",
        marginBottom: "20px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "600" }}>
        Student Attendance Viewer
      </h1>
      <p style={{ margin: "4px 0 0", opacity: 0.8, fontSize: "14px" }}>
        Track student attendance and identify low-performing students
      </p>
    </header>
  );
}

export default Header;