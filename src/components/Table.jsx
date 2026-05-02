import React from "react";

export default function Table({ title, data }) {
  if (!data || data.length === 0) return <p>Loading...</p>;

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>{title}</h2>
      <div style={{ overflowX: "auto" }}>
        <table border="1" width="100%">
          <thead>
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {Object.values(row).map((val, j) => (
                  <td key={j}>{val}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}