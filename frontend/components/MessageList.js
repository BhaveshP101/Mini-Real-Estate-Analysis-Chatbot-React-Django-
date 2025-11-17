import React from "react";

export default function MessageList({ messages }) {
  return (
    <div style={{ height: "60vh", overflowY: "auto", border: "1px solid #ddd", padding: 10 }}>
      {messages.map((m, i) => (
        <div key={i} className={m.from === "user" ? "text-end mb-2" : "text-start mb-2"}>
          <span className={m.from === "user" ? "badge bg-primary" : "badge bg-secondary"}>
            {m.text}
          </span>
        </div>
      ))}
    </div>
  );
}
