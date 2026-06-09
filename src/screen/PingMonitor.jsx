import React, { useState, useEffect, useRef } from "react";
import PingCard from "../components/PingCard";
import { usePingStats } from "../hooks/usePingStats";
import { CONFIG } from "../config";
import HistoryLog from "../components/HistoryLog";

const theme = {
    bg: "#020617",
    cardBg: "rgba(30, 41, 59, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    textMain: "#E2E8F0",
    textMuted: "#64748B",
    accent: "#38bdf8",
    success: "#10b981",
    danger: "#ef4444"
};

export default function PingMonitor() {
    const { history, events, updateStats, addEvent } = usePingStats();
    const [groupedNodes, setGroupedNodes] = useState({});
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const prevStatus = useRef({});

    const fetchPingData = async () => {
        try {
            const response = await fetch(`/ping_result.csv?t=${new Date().getTime()}`);
            const text = await response.text();
            const blocks = text.split(/={30,}/).filter(b => b.trim() !== "");

            const parsedNodes = blocks.map(block => {
                const getValue = (key) => {
                    const line = block.split('\n').find(l => l.trim().startsWith(key));
                    return line ? line.split(':')[1].trim() : "";
                };
                const desc = getValue("Description");
                const ip = getValue("IP Address");
                const [stadium, device] = desc.includes("#") ? desc.split("#") : ["ทั่วไป", desc];
                const status = getValue("Last Ping Status") === "Succeeded" ? "ONLINE" : "TIMEOUT";
                const ping = getValue("Last Ping Time") || "0";

                const node = { group: stadium, name: device, ip, status, ping };

                // --- จัดการ Logic ที่นี่ที่เดียว ---
                updateStats(node);
                if (prevStatus.current[ip] === "ONLINE" && status === "TIMEOUT") {
                    addEvent(node);
                    if (Notification.permission === "granted") {
                        new Notification(`Alert: ${device} is DOWN!`, { body: `IP: ${ip}` });
                    }
                }
                prevStatus.current[ip] = status;

                return node;
            });

            const grouped = parsedNodes.reduce((acc, node) => {
                if (!acc[node.group]) acc[node.group] = [];
                acc[node.group].push(node);
                return acc;
            }, {});

            setGroupedNodes(grouped);
            setLoading(false);
        } catch (error) { console.error("Error fetching ping data:", error); }
    };

    useEffect(() => {
        if (Notification.permission !== "granted") Notification.requestPermission();
        fetchPingData();
        const interval = setInterval(fetchPingData, CONFIG.REFETCH_INTERVAL);
        return () => clearInterval(interval);
    }, []);

    // ระบบค้นหา (Filter)
    const filteredGroupedNodes = Object.entries(groupedNodes).reduce((acc, [stadium, devices]) => {
        // ใช้ .trim() เพื่อตัดช่องว่างหัวท้าย และ .toLowerCase() เพื่อไม่สนใจตัวพิมพ์เล็กใหญ่
        const term = searchTerm.toLowerCase().trim();

        const filtered = devices.filter(d =>
            d.name.toLowerCase().includes(term) ||
            d.ip.toLowerCase().includes(term) ||
            stadium.toLowerCase().includes(term) // เพิ่มการค้นหาจากชื่อสนามโดยตรงด้วย
        );

        if (filtered.length > 0) acc[stadium] = filtered;
        return acc;
    }, {});

    // ... (ส่วน return)
    return (
        <div>
            <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ค้นหาอุปกรณ์ หรือ IP..."
                style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: theme.border,
                    background: theme.cardBg,
                    color: theme.textMain,
                    outline: "none",
                    marginBottom: "20px"
                }}
            />
            <div style={{ display: "grid", gap: "20px" }}>
                {Object.entries(filteredGroupedNodes).map(([name, devs]) => (
                    <PingCard
                        key={name}
                        stadiumName={name}
                        devices={devs}
                        history={history} // ส่ง history เข้าไป
                    />))}
            </div>
            <HistoryLog events={events} />
        </div>
    );
}