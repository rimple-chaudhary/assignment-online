import React from "react";
import AnalyticsChart from "./charts/AnalyticsChart";
import ConversionChart from "./charts/ConversionChart";
import LocationChart from "./charts/LocationChart";
import TrafficChart from "./charts/TrafficChart";
import "./Dashboard.css";
import Tiles from "./Tiles";

function Dashboard() {
  return (
    <div className="dashboard">
      <header>
        <h1>User Analytics</h1>
        <p>Traffic, sign-ups and conversion at a glance. Sample data.</p>
      </header>
      <main>
        <div className="overview">
          <Tiles />
          <TrafficChart />
        </div>
        <div className="breakdown">
          <LocationChart />
          <ConversionChart />
          <AnalyticsChart />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
