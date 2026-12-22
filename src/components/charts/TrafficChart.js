import { Select } from "antd";
import React, { useMemo, useState } from "react";
import { traffic } from "../../data";
import Panel from "../Panel";
import EChart from "./EChart";
import { categoryAxis, COLORS, grid, legend, tooltip, valueAxis } from "./theme";

const RANGES = [
  { value: 12, label: "Current year" },
  { value: 6, label: "Last 6 months" },
  { value: 3, label: "Last 3 months" },
];

const buildOption = (rows) => ({
  color: [COLORS.blue, COLORS.red, COLORS.teal],
  grid: { ...grid, top: 16, bottom: 40 },
  legend: { ...legend, bottom: 0 },
  tooltip: { ...tooltip, trigger: "axis" },
  xAxis: categoryAxis(rows.map(({ month }) => month)),
  yAxis: { ...valueAxis, min: -100, max: 100, interval: 50 },
  series: [
    { name: "User Signup", type: "bar", barMaxWidth: 24, data: rows.map(({ signups }) => signups ?? "-") },
    { name: "User Subscription", type: "bar", barMaxWidth: 24, data: rows.map(({ subscriptions }) => subscriptions ?? "-") },
    { name: "Trend", type: "line", symbolSize: 8, lineStyle: { width: 2 }, data: rows.map(({ trend }) => trend) },
  ],
});

function TrafficChart() {
  const [months, setMonths] = useState(RANGES[0].value);
  const option = useMemo(() => buildOption(traffic.slice(-months)), [months]);

  return (
    <Panel
      title="User Traffic"
      action={<Select aria-label="Period" value={months} options={RANGES} onChange={setMonths} style={{ width: 150 }} />}
    >
      <EChart option={option} height={370} label="Monthly change in sign-ups and subscriptions, with the overall trend" />
    </Panel>
  );
}

export default TrafficChart;
