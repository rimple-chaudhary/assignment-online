import { ConfigProvider, theme } from "antd";
import React from "react";
import Dashboard from "./components/Dashboard";

const antdTheme = { algorithm: theme.darkAlgorithm, token: { colorBgContainer: "#091823" } };

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <Dashboard />
    </ConfigProvider>
  );
}

export default App;
