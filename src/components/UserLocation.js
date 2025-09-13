import React from "react";

export default function UserLocation() {
  return (
    <div className="card">
      <div className="card-header">
        <h3>User Location</h3>
        <button className="small-btn">This Month ▾</button>
      </div>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
        alt="map"
        style={{ width: "100%", marginTop: 12 }}
      />
    </div>
  );
}
