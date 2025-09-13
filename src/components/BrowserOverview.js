import React from "react";

export default function BrowserOverview() {
  const rows = [
    { name: "Google Chrome", percent: "54%", img: "https://img.icons8.com/color/48/chrome--v1.png" },
    { name: "Firefox", percent: "23%", img: "https://img.icons8.com/color/48/firefox.png" },
    { name: "Microsoft Edge", percent: "19%", img: "https://img.icons8.com/color/48/ms-edge-new.png" },
    { name: "Brave", percent: "11%", img: "https://img.icons8.com/color/48/brave.png" },
    { name: "Apple Safari", percent: "7%", img: "https://img.icons8.com/color/48/safari--v1.png" },
    { name: "Opera", percent: "3%", img: "https://img.icons8.com/color/48/opera--v1.png" },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h3>Browser Overview</h3>
        <button className="small-btn">This Month ▾</button>
      </div>
      <ul className="browser-list">
        {rows.map((r) => (
          <li key={r.name}>
            <img src={r.img} alt={r.name} width="28" />
            <div>
              <div className="browser-name">{r.name}</div>
              <div className="browser-sub">{r.percent} user</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

