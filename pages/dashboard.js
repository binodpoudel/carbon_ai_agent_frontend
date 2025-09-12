import React, { useEffect, useState } from "react";
import {
  Box, Paper, Typography, CircularProgress, Alert, Select, MenuItem, FormControl, InputLabel
} from "@mui/material";
import {
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const COLORS = ["#4CAF50", "#81C784", "#A5D6A7", "#388E3C", "#2E7D32"];
const API_BASE = "https://your-backend-url.com";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [factorFilter, setFactorFilter] = useState("All");

  useEffect(() => {
    fetch(`${API_BASE}/agent/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "Show my carbon dashboard overview" })
    })
      .then(res => res.ok ? res.json() : Promise.reject("Failed to fetch dashboard"))
      .then(resData => {
        setData(resData);
        setLoading(false);
      })
      .catch(err => {
        setError(err.toString());
        setLoading(false);
      });
  }, []);

  // Prepare Pie chart data
  const pieData = data?.calculationResults?.map((calc, idx) => ({
    name: calc.name || `Factor ${idx + 1}`,
    value: calc.value ?? 0
  })) || [];

  // Prepare Bar chart data (recent activities if available, else calculationResults)
  const barData = data?.recentActivities?.map(act => ({
    name: act.type || act.name || "Activity",
    emission: act.emission || act.value || 0
  })) || pieData.map(d => ({ name: d.name, emission: d.value }));

  // Prepare Line chart data (emissions over time if available)
  const lineData = data?.emissionHistory?.map((entry, idx) => ({
    date: entry.date || `T${idx + 1}`,
    emission: entry.emission
  })) || [];

  // Filter for factor
  const factorsList = pieData.map(d => d.name);
  const filteredPieData = factorFilter === "All"
    ? pieData
    : pieData.filter(d => d.name === factorFilter);
  const filteredBarData = factorFilter === "All"
    ? barData
    : barData.filter(d => d.name === factorFilter);

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Dashboard Overview</Typography>
        {loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : data ? (
          <>
            <Typography variant="h6" sx={{ mt: 2 }}>Summary:</Typography>
            <Typography>{data.finalAnswer ?? "No summary available."}</Typography>
            {/* Filter dropdown for factors */}
            <FormControl sx={{ mt: 3, minWidth: 200 }}>
              <InputLabel>Filter by Factor</InputLabel>
              <Select
                value={factorFilter}
                label="Filter by Factor"
                onChange={e => setFactorFilter(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                {factorsList.map(f => <MenuItem key={f} value={f}>{f}</MenuItem>)}
              </Select>
            </FormControl>
            {/* Pie Chart */}
            <Typography variant="h6" sx={{ mt: 3 }}>Emissions Breakdown (Pie)</Typography>
            <Box sx={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={filteredPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {filteredPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            {/* Bar Chart */}
            <Typography variant="h6" sx={{ mt: 3 }}>Emission Activities (Bar)</Typography>
            <Box sx={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <BarChart data={filteredBarData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="emission" fill="#4CAF50" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
            {/* Line Chart */}
            {lineData.length > 0 && (
              <>
                <Typography variant="h6" sx={{ mt: 3 }}>Emissions Over Time (Line)</Typography>
                <Box sx={{ width: "100%", height: 250 }}>
                  <ResponsiveContainer>
                    <LineChart data={lineData}>
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="emission" stroke="#388E3C" />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </>
            )}
          </>
        ) : <Typography>No dashboard data found.</Typography>}
      </Paper>
    </Box>
  );
}