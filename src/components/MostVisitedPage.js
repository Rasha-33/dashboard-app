import React from "react";
import { Doughnut } from "react-chartjs-2";

export default function MostVisitedPage() {
  const data = {
    labels: ["Request a Quote", "Career", "Work"],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: ["#2563eb", "#f59e0b", "#ef4444"],
        hoverOffset: 6,
      },
    ],
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>Most Visited Page</h3>
        <button className="small-btn">This Month ▾</button>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ width: 140, height: 140 }}>
          <Doughnut data={data} />
        </div>

        <table className="mini-table">
          <tbody>
            <tr>
              <td>Request a Quote</td>
              <td className="mono">547,914</td>
              <td style={{ color: "#10b981" }}>81.94%</td>
            </tr>
            <tr>
              <td>Career</td>
              <td className="mono">347,321</td>
              <td style={{ color: "#10b981" }}>74.12%</td>
            </tr>
            <tr>
              <td>Work</td>
              <td className="mono">217,543</td>
              <td style={{ color: "#10b981" }}>68.08%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
