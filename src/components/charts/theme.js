// Series colours, checked for contrast on the dashboard background and for colour-blind separation.
export const COLORS = { blue: "#0082CC", red: "#FB4540", teal: "#0FA396" };

export const SURFACE = "#091823";

const TEXT = "#AEBBDA";

export const legend = { icon: "circle", itemWidth: 8, itemHeight: 8, textStyle: { color: TEXT } };

export const tooltip = { backgroundColor: "#12283A", borderWidth: 0, textStyle: { color: "#FFFFFF" } };

export const grid = { left: 8, right: 16, top: 40, bottom: 8, containLabel: true };

export const categoryAxis = (data) => ({
  type: "category",
  data,
  // Keep the labels at the bottom when the values go below zero.
  axisLine: { show: false, onZero: false },
  axisTick: { show: false },
  axisLabel: { color: TEXT },
});

export const valueAxis = {
  type: "value",
  axisLabel: { color: TEXT },
  splitLine: { lineStyle: { color: "#1E3447" } },
};
