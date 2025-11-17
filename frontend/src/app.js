import React, { useState } from "react";
import ChatInput from "./components/ChatInput";
import MessageList from "./components/MessageList";
import SummaryCard from "./components/SummaryCard";
import TrendChart from "./components/TrendChart";
import DataTable from "./components/DataTable";
import { analyze } from "./api";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [summary, setSummary] = useState(null);
  const [chart, setChart] = useState(null);
  const [table, setTable] = useState([]);

  const sendQuery = async (text) => {
    setMessages((m) => [...m, { from: "user", text }]);

    try {
      const res = await analyze(text);

      setSummary(res.summary);
      setChart(res.chart);
      setTable(res.table);

      setMessages((m) => [...m, { from: "bot", text: res.summary }]);
    } catch (e) {
      setMessages((m) => [...m, { from: "bot", text: "Error fetching data" }]);
    }
  };

  return (
    <div className="container py-4">
      <h3>Real Estate Analysis Chatbot</h3>

      <div className="row mt-4">
        <div className="col-md-5">
          <MessageList messages={messages} />
          <ChatInput onSend={sendQuery} />
        </div>

        <div className="col-md-7">
          <SummaryCard summary={summary} />
          <TrendChart chart={chart} />
          <DataTable data={table} />
        </div>
      </div>
    </div>
  );
}
