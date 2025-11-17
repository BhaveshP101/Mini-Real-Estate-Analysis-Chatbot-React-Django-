import React from "react";

export default function DataTable({ data }) {
  if (!data || data.length === 0) return null;

  const cols = Object.keys(data[0]);

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>Filtered Data</h5>
        <table className="table table-sm">
          <thead>
            <tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {cols.map((c) => <td key={c}>{String(row[c])}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
