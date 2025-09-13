import React from "react";
import { Line } from "react-chartjs-2";

export default function UserOverview() {
  const data = {
    labels: ["Nov 1", "Nov 8", "Nov 12", "Nov 18", "Nov 24", "Nov 30"],
    datasets: [
      {
        label: "Users",
        data: [12000, 22000, 14000, 25000, 19000, 23000],
        borderColor: "#1e40af",
        backgroundColor: "rgba(30,64,175,0.08)",
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        borderWidth: 3,
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "#eef2ff" }, ticks: { stepSize: 5000 } },
    },
  };

  return (
    <div className="card user-overview">
      <div className="card-header">
        <h3>User Overview</h3>
        <button className="small-btn">This Month ▾</button>
      </div>
      <div style={{ height: 220 }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
