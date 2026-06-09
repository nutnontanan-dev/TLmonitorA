import { useState } from "react";

export default function Ping() {
  return (
    <div>
      <h2 style={{ color: "#34d399", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
        ⚡ Network Device Ping Monitor
      </h2>
      <p style={{ color: "#94a3b8", fontSize: "0.95rem", marginBottom: "30px" }}>
        ระบบตรวจสอบสถานะการเชื่อมต่ออุปกรณ์ Encoder ประจำสนาม
      </p>
      
      {/* 🛠️ ส่วนจำลอง UI รอการเชื่อมต่อ Backend ในอนาคต */}
      <div style={{ padding: "40px", border: "2px dashed #334155", borderRadius: "12px", textAlign: "center", color: "#64748b", backgroundColor: "#1e293b" }}>
        <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🔧</div>
        <div style={{ fontWeight: 700, color: "#cbd5e1", marginBottom: "6px" }}>อยู่ระหว่างการพัฒนา</div>
      </div>
    </div>
  );
}