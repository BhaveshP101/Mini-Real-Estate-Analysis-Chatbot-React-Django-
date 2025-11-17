import React, { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  return (
    <div className="input-group mt-3">
      <input
        className="form-control"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask: Analyze Wakad"
      />
      <button className="btn btn-primary" onClick={() => onSend(text)}>
        Send
      </button>
    </div>
  );
}
