import { useState } from "react";
import Ss26 from "./screen/ss26";
import Ss27 from "./screen/ss27";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("ss27"); // หน้าเริ่มต้น
  const [isCollapsed, setIsCollapsed] = useState(false);       // State ควบคุมการซ่อน Sidebar

  // ── DESIGN SYSTEM (ธีมกระจกมืดสอดคล้องกับหน้า Screen) ──
  const theme = {
    bg: "#020617",
    sidebarBg: "rgba(15, 23, 42, 0.9)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    textMain: "#E2E8F0",
    textMuted: "#64748B",
    accent: "#38bdf8"
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: theme.bg, color: theme.textMain, fontFamily: "'Inter', sans-serif" }}>
      
      {/* ── SIDEBAR CONTAINER ── */}
      <aside
        style={{
          width: isCollapsed ? "70px" : "260px", // ถ้าหดเหลือ 70px ถ้ากางออกยาว 260px
          transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)", // เคลื่อนไหวสมูท
          backgroundColor: theme.sidebarBg,
          backdropFilter: "blur(16px)",
          borderRight: theme.border,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          position: "sticky",
          top: 0,
          zIndex: 100,
          overflowX: "hidden", // ป้องกันตัวหนังสือล้นตอนกำลังหด
          padding: "20px 12px",
          boxSizing: "border-box"
        }}
      >
        {/* หัว Sidebar & ปุ่ม Toggle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: isCollapsed ? "center" : "space-between", marginBottom: "30px", padding: "0 4px" }}>
          {!isCollapsed && (
            <div style={{ fontSize: "0.85rem", fontWeight: 800, letterSpacing: "0.05em", color: theme.accent }}>
              📊 DASHBOARD
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: theme.border,
              color: theme.textMain,
              borderRadius: "6px",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "0.2s"
            }}
            title={isCollapsed ? "ขยายเมนู" : "ซ่อนเมนู"}
          >
            {isCollapsed ? "▶" : "◀"}
          </button>
        </div>

        {/* ── TABS NAVIGATION ── */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
          
          {/* TAB: Season 2026/27 */}
          <button
            onClick={() => setCurrentScreen("ss27")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: isCollapsed ? "center" : "flex-start",
              gap: "12px",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: 600,
              width: "100%",
              transition: "0.2s",
              backgroundColor: currentScreen === "ss27" ? "rgba(56, 189, 248, 0.1)" : "transparent",
              color: currentScreen === "ss27" ? theme.accent : theme.textMuted,
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>📅</span>
            {!isCollapsed && <span>Season 2026/27</span>}
          </button>

          {/* TAB: Season 2025/26 */}
          <button
            onClick={() => setCurrentScreen("ss26")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: isCollapsed ? "center" : "flex-start",
              gap: "12px",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: 600,
              width: "100%",
              transition: "0.2s",
              backgroundColor: currentScreen === "ss26" ? "rgba(56, 189, 248, 0.1)" : "transparent",
              color: currentScreen === "ss26" ? theme.accent : theme.textMuted,
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>⏳</span>
            {!isCollapsed && <span>Season 2025/26</span>}
          </button>

        </nav>

        {/* เครดิตด้านล่าง Sidebar */}
        {!isCollapsed && (
          <div style={{ fontSize: "0.65rem", color: theme.textMuted, textAlign: "center", padding: "8px 0" }}>
            Thai League Live Feed v2.0
          </div>
        )}
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main style={{ flex: 1, padding: "24px", minWidth: 0, overflowY: "auto" }}>
        {currentScreen === "ss27" ? <Ss27 /> : <Ss26 />}
      </main>

      <Analytics />
    </div>
  );
}