import React from "react";
import { Bar, Line } from "react-chartjs-2";

export default function StatCard({ title, value, change, changeColor, chartType, chartData }) {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <div className="stat-card card">
      <div className="stat-top">
        <p className="stat-title">{title}</p>
        <div className="stat-change" style={{ color: changeColor }}>
          {change}
        </div>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-chart" style={{ height: 70 }}>
        {chartType === "bar" ? <Bar data={chartData} options={options} /> : <Line data={chartData} options={options} />}
      </div>
    </div>
  );
}
