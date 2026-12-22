import React from "react";
import { tiles } from "../data";
import "./Tiles.css";

const formatChange = (change) => `${change > 0 ? "+" : ""}${change}%`;

function Tiles() {
  return (
    <ul className="tiles">
      {tiles.map(({ title, icon, color, value, change }) => (
        <li key={title} className="tile">
          <span className="tile-icon" style={{ backgroundColor: color }}>
            <img src={icon} alt="" />
          </span>
          <div className="tile-text">
            <span className="tile-title">{title}</span>
            <strong className="tile-value">{value.toLocaleString("en-US")}</strong>
          </div>
          {change !== undefined && (
            <span className={`tile-change ${change < 0 ? "is-down" : "is-up"}`}>{formatChange(change)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default Tiles;
