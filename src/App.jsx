import { useState } from "react";
import Ss27 from "./screen/ss27";
import Ss26 from "./screen/ss26";
import Ping from "./screen/ping";

export default function App() {
  // สลับหน้าจอ: "ss27" (Default), "ss26", "ping"
  const [activeScreen, setActiveScreen] = useState("ss27");

  // ฟังก์ชันช่วยจัดการสไตล์ปุ่มใน Sidebar ตอนที่ถูกเลือก
  const getMenuButtonStyle = (screenName, isPingButton = false) => {
    const isActive = activeScreen === screenName;
    return {
      padding: "12px 16px",
      cursor: "pointer",
      borderRadius: "8px",
      marginBottom: "8px",
      transition: "all 0.2s ease",
      backgroundColor: isActive ? "#334155" : "transparent",
      color: isActive ? (isPingButton ? "#34d399" : "#38bdf8") : "#94a3b8",
      fontWeight: isActive ? 700 : 400,
      display: "flex",
      alignItems: "center",
      gap: "10px",
      border: "none",
      width: "100%",
      textAlign: "left",
      fontSize: "0.95rem"
    };
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#0f172a", color: "#f8fafc", fontFamily: "sans-serif" }}>
      
      {/* 🧭 Sidebar Menu */}
      <aside style={{ width: "260px", backgroundColor: "#1e293b", padding: "24px", borderRight: "1px solid #334155" }}>
        <div style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "32px", color: "#38bdf8", display: "flex", alignItems: "center", gap: "8px" }}>
          📡 <span>Broadcast Ops</span>
        </div>
        
        <nav>
          <button onClick={() => setActiveScreen("ss27")} style={getMenuButtonStyle("ss27")}>
            📅 Calendar 2026/2027
          </button>
          <button onClick={() => setActiveScreen("ss26")} style={getMenuButtonStyle("ss26")}>
            📅 Calendar 2025/2026
          </button>
          <button onClick={() => setActiveScreen("ping")} style={getMenuButtonStyle("ping", true)}>
            ⚡ Network Ping Tools
          </button>
        </nav>
      </aside>

      {/* 🖥️ Main Content Display (พื้นที่แสดงผลหน้าจอหลัก) */}
      <main style={{ flex: 1, padding: "40px", overflowY: "auto" }}>
        {activeScreen === "ss27" && <Ss27 />}
        {activeScreen === "ss26" && <Ss26 />}
        {activeScreen === "ping" && <Ping />}
      </main>

    </div>
  );
}