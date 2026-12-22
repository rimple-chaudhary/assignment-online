import React from "react";
import { locations } from "../../data";
import Panel from "../Panel";
import EChart from "./EChart";
import { categoryAxis, COLORS, grid, legend, SURFACE, tooltip, valueAxis } from "./theme";

const bar = { type: "bar", stack: "total", barWidth: 12, itemStyle: { borderColor: SURFACE, borderWidth: 1 } };

const option = {
  color: [COLORS.red, COLORS.teal],
  grid,
  legend: { ...legend, top: 0 },
  tooltip: { ...tooltip, trigger: "axis" },
  xAxis: categoryAxis(locations.map(({ day }) => day)),
  yAxis: valueAxis,
  series: [
    { ...bar, name: "Country", data: locations.map(({ country }) => country) },
    { ...bar, name: "City", data: locations.map(({ city }) => city) },
  ],
};

function LocationChart() {
  return (
    <Panel title="Location">
      <EChart option={option} label="Visits by country and city for each day of the week" />
    </Panel>
  );
}

export default LocationChart;
