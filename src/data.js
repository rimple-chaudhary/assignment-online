import activeUsersIcon from "./assets/icons/active-users.png";
import arrowDownIcon from "./assets/icons/arrow-down.png";
import arrowUpIcon from "./assets/icons/arrow-up.png";
import clicksIcon from "./assets/icons/clicks.png";

// Sample data. Replace this module with API calls to connect the dashboard to a backend.

export const tiles = [
  { title: "Total Visits", icon: arrowDownIcon, color: "#3F46F7", value: 6800, change: 1.29 },
  { title: "Total Subscribers", icon: arrowUpIcon, color: "#FE8743", value: 32, change: -1.29 },
  { title: "Active Users", icon: activeUsersIcon, color: "#00C543", value: 20 },
  { title: "Total Clicks", icon: clicksIcon, color: "#8923D9", value: 199 },
];

// Net change per month. A missing value means there was no change to report.
export const traffic = [
  { month: "Jan", subscriptions: -20.5, trend: 5 },
  { month: "Feb", signups: -40, trend: 10 },
  { month: "Mar", subscriptions: 42.5, trend: 20 },
  { month: "Apr", signups: -30, trend: 15 },
  { month: "May", subscriptions: -20.5, trend: 25 },
  { month: "Jun", signups: -60, trend: 30 },
  { month: "Jul", subscriptions: 60.5, trend: 40 },
  { month: "Aug", signups: -40, trend: 35 },
  { month: "Sep", subscriptions: -10.5, trend: 45 },
  { month: "Oct", signups: 56, trend: 50 },
  { month: "Nov", subscriptions: 44.5, trend: 55 },
];

export const locations = [
  { day: "Mon", country: 500, city: 200 },
  { day: "Tue", country: 400, city: 600 },
  { day: "Wed", country: 300, city: 100 },
  { day: "Thu", country: 600, city: 500 },
  { day: "Fri", country: 700, city: 400 },
  { day: "Sat", country: 400, city: 400 },
  { day: "Sun", country: 700, city: 400 },
];

export const conversion = [
  { name: "Total User Visit", value: 148 },
  { name: "User Sign up", value: 235 },
  { name: "User Subscribed", value: 1080 },
];

export const analytics = {
  Weekly: [
    { label: "Mon", visitors: 12, signups: 6 },
    { label: "Tue", visitors: 18, signups: 9 },
    { label: "Wed", visitors: 15, signups: 11 },
    { label: "Thu", visitors: 22, signups: 10 },
    { label: "Fri", visitors: 27, signups: 14 },
    { label: "Sat", visitors: 19, signups: 8 },
    { label: "Sun", visitors: 14, signups: 5 },
  ],
  Monthly: [
    { label: "Jan", visitors: 25, signups: 10 },
    { label: "Feb", visitors: 22, signups: 15 },
    { label: "Mar", visitors: 20, signups: 13 },
    { label: "Apr", visitors: 18, signups: 20 },
    { label: "May", visitors: 30, signups: 18 },
  ],
  Yearly: [
    { label: "2020", visitors: 90, signups: 41 },
    { label: "2021", visitors: 124, signups: 66 },
    { label: "2022", visitors: 171, signups: 95 },
    { label: "2023", visitors: 230, signups: 142 },
  ],
};
