# User Analytics Dashboard

A responsive analytics dashboard built with React, Ant Design and Apache ECharts. It shows headline metrics alongside traffic, location, conversion and engagement charts.

**Live demo:** <https://rimple-chaudhary.github.io/assignment-online>

![The dashboard on a desktop screen](docs/dashboard.png)

## Features

- **Headline metrics** with the change since the last period, coloured by direction
- **User traffic:** sign-ups, subscriptions and trend by month, for the full year or the last three or six months
- **Location:** stacked visits by country and city for each day
- **Conversion rate:** share of users at each stage
- **Website analytics:** visitors and sign-ups by week, month or year
- Responsive layout from phone to desktop, with tooltips and a text description for every chart

The dashboard uses sample data and has no backend.

## Tech stack

| Area | Tools |
|---|---|
| UI | React 18, Ant Design 5 |
| Charts | Apache ECharts 6 |
| Build | Create React App |
| Tests | Jest, React Testing Library |
| Hosting | GitHub Pages |

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/rimple-chaudhary/assignment-online.git
cd assignment-online
npm install
npm start
```

The app opens at <http://localhost:3000>. It needs no environment variables.

| Command | Purpose |
|---|---|
| `npm start` | Run the development server |
| `npm test` | Run the tests in watch mode |
| `npm run build` | Create a production build in `build/` |
| `npm run deploy` | Build and publish to the `gh-pages` branch |

## Structure

```
src/
├── App.js                  # Ant Design theme
├── data.js                 # Sample data
└── components/
    ├── Dashboard.js        # Page layout
    ├── Tiles.js            # Headline metrics
    ├── Panel.js            # Titled card shared by the charts
    └── charts/
        ├── EChart.js       # Creates, resizes and disposes an ECharts instance
        ├── theme.js        # Shared colours, axes, legend and tooltip
        └── *Chart.js       # One file per chart: data in, ECharts option out
```

All data lives in `src/data.js`, so connecting the dashboard to an API means replacing that one module. `EChart` imports only the chart types in use, which keeps the rest of the library out of the bundle.

## Author

Rimple Chaudhary · [GitHub](https://github.com/rimple-chaudhary) · [Portfolio](https://www.rimple-chaudhary.dev)
