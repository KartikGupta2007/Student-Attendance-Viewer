import React from "react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: "40px",
        padding: "16px 24px",
        background: "#f3f4f6",
        borderTop: "1px solid #e5e7eb",
        textAlign: "center",
        fontSize: "14px",
        color: "#4b5563",
      }}
    >
      <p style={{ margin: 0 }}>
        © {year} Student Attendance Viewer • Built with React
      </p>
      <p style={{ margin: "4px 0 0", fontSize: "12px", opacity: 0.7 }}>
        Designed for teachers to track attendance easily
      </p>
    </footer>
  );
}

export default Footer;