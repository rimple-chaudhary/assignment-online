import React from "react";
import { conversion } from "../../data";
import Panel from "../Panel";
import EChart from "./EChart";
import { COLORS, legend, SURFACE, tooltip } from "./theme";

const total = conversion.reduce((sum, { value }) => sum + value, 0);

const option = {
  color: [COLORS.teal, COLORS.red, COLORS.blue],
  legend: { ...legend, bottom: 0 },
  tooltip: { ...tooltip, trigger: "item", formatter: "{b}: {c} ({d}%)" },
  title: {
    text: total.toLocaleString("en-US"),
    subtext: "Total users",
    left: "center",
    top: "36%",
    textStyle: { color: "#FFFFFF", fontSize: 32 },
    subtextStyle: { color: "#AEBBDA", fontSize: 13 },
  },
  series: [
    {
      type: "pie",
      radius: ["55%", "72%"],
      center: ["50%", "45%"],
      itemStyle: { borderColor: SURFACE, borderWidth: 2 },
      label: { show: false },
      data: conversion,
    },
  ],
};

function ConversionChart() {
  return (
    <Panel title="Conversion Rate">
      <EChart option={option} label="Users by stage: visited, signed up and subscribed" />
    </Panel>
  );
}

export default ConversionChart;
