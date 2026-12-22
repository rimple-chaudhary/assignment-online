import { Segmented } from "antd";
import React, { useMemo, useState } from "react";
import { analytics } from "../../data";
import Panel from "../Panel";
import EChart from "./EChart";
import { categoryAxis, COLORS, grid, legend, tooltip, valueAxis } from "./theme";

const line = { type: "line", symbolSize: 8, lineStyle: { width: 2 } };

const buildOption = (rows) => ({
  color: [COLORS.blue, COLORS.teal],
  grid,
  legend: { ...legend, top: 0 },
  tooltip: { ...tooltip, trigger: "axis" },
  xAxis: categoryAxis(rows.map(({ label }) => label)),
  yAxis: valueAxis,
  series: [
    { ...line, name: "Visitors", data: rows.map(({ visitors }) => visitors) },
    { ...line, name: "Sign-ups", data: rows.map(({ signups }) => signups) },
  ],
});

function AnalyticsChart() {
  const [period, setPeriod] = useState("Monthly");
  const option = useMemo(() => buildOption(analytics[period]), [period]);

  return (
    <Panel
      title="Website Analytics"
      action={<Segmented size="small" options={Object.keys(analytics)} value={period} onChange={setPeriod} />}
    >
      <EChart option={option} label={`${period} visitors and sign-ups`} />
    </Panel>
  );
}

export default AnalyticsChart;
