import React from "react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <h2 className="logo">Analytix</h2>
      </div>

      <nav className="menu">
        <ul>
          <li className="active">Dashboard</li>
          <li>Calendar</li>
          <li>Kanban Board</li>
          <li>File Manager</li>
          <li>Profile</li>
          <li>Billing</li>
          <li>Pricing Plans</li>
          <li>FAQs</li>
        </ul>
      </nav>

      <div className="components">
        <p className="small">Components</p>
        <ul>
          <li>Cards</li>
          <li>Table</li>
          <li>Form Elements</li>
          <li>Widgets</li>
        </ul>
      </div>
    </aside>
  );
}
