import { useState } from "react";
// 🚨 นำเข้าหน้า Screen ทั้งสองปีของคุณ
import Ss26 from "./screen/ss26";
import Ss27 from "./screen/ss27";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("ss27"); // หน้าเริ่มต้น
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);   // State ควบคุมการเปิด/ปิด Sidebar

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0b0f19", color: "#e2e8f0" }}>
      
      {/* ── 1. SIDEBAR PANEL ── */}
      <div
        style={{
          // ควบคุมความกว้างด้วย State ถ้าปิดให้กว้าง 0px
          width: isSidebarOpen ? "260px" : "0px",
          minWidth: isSidebarOpen ? "260px" : "0px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)", // อนิเมชันเลื่อนเปิด-ปิดแบบสมูท
          background: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(16px)",
          borderRight: isSidebarOpen ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid transparent",
          overflow: "hidden", // ซ่อนคอนเทนต์ส่วนเกินตอนหดตัว
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ล็อคความกว้างของคอนเทนต์ด้านในไว้ ไม่ให้ตัวหนังสือบีบเบี้ยวตอนสไลด์ปิด */}
        <div style={{ padding: "24px 16px", display: "flex", flexDirection: "column", gap: "28px", minWidth: "260px" }}>
          
          {/* Logo / Title */}
          <div>
            <div style={{ fontSize: "0.65rem", color: "#38bdf8", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Management
            </div>
            <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "#fff", marginTop: "2px" }}>
              ⚽ Thai League IBC
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ fontSize: "0.65rem", color: "#64748B", fontWeight: 700, marginBottom: "4px", paddingLeft: "8px" }}>
              SELECT SEASON
            </div>
            
            <button
              onClick={() => setCurrentScreen("ss26")}
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                border: "none",
                background: currentScreen === "ss26" ? "rgba(56, 189, 248, 0.12)" : "transparent",
                color: currentScreen === "ss26" ? "#38bdf8" : "#94a3b8",
                textAlign: "left",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "0.2s",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              📅 <span>Season 2025/26</span>
            </button>

            <button
              onClick={() => setCurrentScreen("ss27")}
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                border: "none",
                background: currentScreen === "ss27" ? "rgba(56, 189, 248, 0.12)" : "transparent",
                color: currentScreen === "ss27" ? "#38bdf8" : "#94a3b8",
                textAlign: "left",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "0.2s",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              📅 <span>Season 2026/27</span>
            </button>
          </div>

        </div>
      </div>

      {/* ── 2. MAIN CONTENT AREA ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        
        {/* Top Bar สำหรับวางปุ่มสลับเปิด-ปิดเมนู */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          padding: "12px 24px", 
          background: "rgba(15, 23, 42, 0.2)", 
          borderBottom: "1px solid rgba(255, 255, 255, 0.02)" 
        }}>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              background: "rgba(30, 41, 59, 0.5)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "6px",
              color: isSidebarOpen ? "#94a3b8" : "#38bdf8",
              padding: "6px 14px",
              cursor: "pointer",
              fontSize: "0.75rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "0.2s",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
            }}
          >
            {isSidebarOpen ? "⟨ ซ่อนเมนูตัวเลือก" : "☰ แสดงเมนูตัวเลือก"}
          </button>
        </div>

        {/* ส่วนแสดงผลข้อมูลตารางของ Screen นั้นๆ */}
        <div style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
          {currentScreen === "ss26" ? <Ss26 /> : <Ss27 />}
        </div>

      </div>

      <Analytics />
    </div>
  );
}