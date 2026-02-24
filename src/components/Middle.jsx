import axios from "axios";
import React from "react";

function Middle() {
  const [students, setStudents] = React.useState([]);
  const [filter, setFilter] = React.useState("all");
  const [selectedStudent, setSelectedStudent] = React.useState(null);
  const [showLowAttendance, setShowLowAttendance] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  
  // Fetch students
  React.useEffect(() => {
    setLoading(true);
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.data)
      .then((data) => {
        const withAttendance = data.map((s) => ({
          ...s,
          attendance: Math.floor(Math.random() * 101),
          status: Math.random() > 0.5 ? "Present" : "Absent",
        }));
        setStudents(withAttendance);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
        setLoading(false);
      });
  }, []);



  // Filtering logic
  let filteredStudents = students.filter((student) => {
    if (filter === "present") return student.status === "Present";
    if (filter === "absent") return student.status === "Absent";
    return true;
  });

  // toogle feature
  if (showLowAttendance) {
    filteredStudents = filteredStudents.filter(
      (s) => s.attendance < 75
    );
  }

  // loading state
  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        flexDirection: "column",
        alignItems: "center", 
        justifyContent: "center",
        padding: "80px 24px",
        gap: "16px"
      }}>
        <div style={{
          width: "48px",
          height: "48px",
          border: "4px solid #e5e7eb",
          borderTop: "4px solid #3b82f6",
          borderRadius: "50%",
          animation: "spin 1s linear infinite"
        }} />
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <p style={{ color: "#6b7280", fontSize: "16px", fontWeight: "500" }}>
          Loading students...
        </p>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: "24px",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      {/* Filter Controls */}
      <div style={{ 
        marginBottom: "24px",
        padding: "20px",
        background: "linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {
            ["all", "present", "absent"].map((type) => (
                <button
                key={type}
                onClick={() => setFilter(type)}
                style={{
                    padding: "10px 20px",
                    borderRadius: "8px",
                    border: "none",
                    background: filter === type ? "white" : "rgba(255, 255, 255, 0.2)",
                    color: filter === type ? "#14b8a6" : "white",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "600",
                    transition: "all 0.3s ease",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    boxShadow: filter === type ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
                }}
                onMouseEnter={(e) => {
                    if (filter !== type) {
                    e.target.style.background = "rgba(255, 255, 255, 0.3)";
                    }
                }}
                onMouseLeave={(e) => {
                    if (filter !== type) {
                    e.target.style.background = "rgba(255, 255, 255, 0.2)";
                    }
                }}
                >
                {type}
                </button>
            ))
          }
        </div>

        {/* Toggle Low Attendance - Modern Switch */}
        <label style={{ 
          marginLeft: "auto",
          display: "flex", 
          alignItems: "center",
          cursor: "pointer",
          color: "white",
          fontSize: "14px",
          fontWeight: "500",
          gap: "10px"
        }}>
          <div style={{
            position: "relative",
            width: "48px",
            height: "24px",
            background: showLowAttendance ? "#10b981" : "rgba(255, 255, 255, 0.3)",
            borderRadius: "12px",
            transition: "background 0.3s ease",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.2)"
          }}>
            <div style={{
              position: "absolute",
              top: "2px",
              left: showLowAttendance ? "26px" : "2px",
              width: "20px",
              height: "20px",
              background: "white",
              borderRadius: "50%",
              transition: "left 0.3s ease",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }} />
            <input
              type="checkbox"
              checked={showLowAttendance}
              onChange={() => setShowLowAttendance(!showLowAttendance)}
              style={{ 
                position: "absolute",
                opacity: 0,
                width: "100%",
                height: "100%",
                cursor: "pointer"
              }}
            />
          </div>
          Show &lt;75% attendance
        </label>
      </div>

      {/* Student Table */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)",
      }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr style={{ 
              background: "linear-gradient(to right, #f8fafc, #f1f5f9)",
              textAlign: "left" 
            }}>
              <th style={{ 
                padding: "16px 20px",
                borderBottom: "2px solid #e2e8f0",
                fontWeight: "600",
                color: "#334155",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                Name
              </th>
              <th style={{ 
                padding: "16px 20px",
                borderBottom: "2px solid #e2e8f0",
                fontWeight: "600",
                color: "#334155",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                Attendance
              </th>
              <th style={{ 
                padding: "16px 20px",
                borderBottom: "2px solid #e2e8f0",
                fontWeight: "600",
                color: "#334155",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student, index) => {
              const isLow = student.attendance < 75;
              const isSelected = selectedStudent === student.id;

              return (
                <tr
                  key={student.id}
                  onClick={() => setSelectedStudent(student.id)}
                  style={{
                    background: isSelected
                      ? "#dbeafe" 
                      : (isLow ? "#fef2f2" : "#f0fdf4"),
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = isLow ? "#fee2e2" : "#dcfce7";
                      e.currentTarget.style.transform = "scale(1.01)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = isLow ? "#fef2f2" : "#f0fdf4";
                      e.currentTarget.style.transform = "scale(1)";
                    }
                  }}
                >
                  <td style={{ 
                    padding: "16px 20px",
                    borderBottom: index === filteredStudents.length - 1 ? "none" : "1px solid #f1f5f9",
                    fontWeight: "500",
                    color: "#1e293b"
                  }}>
                    {student.name}
                  </td>
                  <td style={{ 
                    padding: "16px 20px",
                    borderBottom: index === filteredStudents.length - 1 ? "none" : "1px solid #f1f5f9",
                    fontWeight: "600",
                    color: isLow ? "#dc2626" : "#16a34a",
                    fontSize: "15px"
                  }}>
                    {student.attendance}%
                  </td>
                  <td style={{ 
                    padding: "16px 20px",
                    borderBottom: index === filteredStudents.length - 1 ? "none" : "1px solid #f1f5f9"
                  }}>
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                        background: student.status === "Present" 
                          ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" 
                          : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                        color: "white",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                        display: "inline-block",
                        letterSpacing: "0.3px"
                      }}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Middle;