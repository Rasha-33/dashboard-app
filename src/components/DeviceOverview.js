import React from "react";

export default function DeviceOverview() {
  const rows = [
    { name: "Computer", percent: "54%", delta: "+1.2%" },
    { name: "Laptop", percent: "23%", delta: "-2.1%" },
    { name: "Tablet", percent: "19%", delta: "+1.7%" },
    { name: "Mobile Phone", percent: "11%", delta: "+2.9%" },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h3>Device Overview</h3>
      </div>

      <ul className="device-list">
        {rows.map((r) => (
          <li key={r.name}>
            <div className="device-icon">📱</div>
            <div>
              <div>{r.name}</div>
              <div className="device-sub">{r.percent} • {r.delta}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
