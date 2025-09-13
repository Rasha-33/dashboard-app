import React from "react";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import UserOverview from "./components/UserOverview";
import MostVisitedPage from "./components/MostVisitedPage";
import BrowserOverview from "./components/BrowserOverview";
import UserLocation from "./components/UserLocation";
import DeviceOverview from "./components/DeviceOverview";

function App() {
  
  const activeVisitorsData = {
    labels: ["", "", "", "", "", "", ""],
    datasets: [{ data: [12, 18, 10, 16, 14, 20, 18], backgroundColor: "#3b82f6" }],
  };

  const visitorsPerMinData = {
    labels: ["", "", "", "", "", "", ""],
    datasets: [{ data: [8, 10, 9, 11, 10, 12, 9], borderColor: "#10b981", backgroundColor: "#10b981", fill: false }],
  };

  const conversionData = {
    labels: ["", "", "", "", ""],
    datasets: [{ data: [10, 20, 15, 25, 18], backgroundColor: "#f59e0b" }],
  };

  const bounceData = {
    labels: ["", "", "", "", "", ""],
    datasets: [{ data: [70, 75, 72, 78, 74, 80], borderColor: "#16a34a", backgroundColor: "rgba(16,163,127,0.08)", fill: true }],
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <header className="main-header">
          <div className="main-header-left">
            <h1 className="logo-small">Analytix</h1>
            <input className="search" placeholder="Search..." />
          </div>
          <div className="main-header-right">Hey, Kevin </div>
        </header>

        
        <section className="stats-grid">
          <StatCard
            title="Active Visitors"
            value="157,367"
            change="+6.7% Increase"
            changeColor="#10b981"
            chartType="bar"
            chartData={activeVisitorsData}
          />
          <StatCard
            title="Visitors per Minute"
            value="9,741"
            change="-13.5% Decrease"
            changeColor="#ef4444"
            chartType="line"
            chartData={visitorsPerMinData}
          />
          <StatCard
            title="Conversion Rate"
            value="9.73%"
            change="+3.5% Increase"
            changeColor="#10b981"
            chartType="bar"
            chartData={conversionData}
          />
          <StatCard
            title="Bounce Rate"
            value="81.94%"
            change="+1.1% Increase"
            changeColor="#10b981"
            chartType="line"
            chartData={bounceData}
          />
        </section>

        
        <section className="charts-row">
          <UserOverview />
          <MostVisitedPage />
        </section>

        
        <section className="bottom-row">
          <BrowserOverview />
          <UserLocation />
          <DeviceOverview />
        </section>
      </div>
    </div>
  );
}

export default App;

