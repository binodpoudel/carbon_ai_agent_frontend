import React, { useEffect, useState } from "react";
import {
  Box, Paper, Typography, CircularProgress, Alert, Select, MenuItem, FormControl, InputLabel, List, ListItem, ListItemText
} from "@mui/material";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const API_BASE = "https://your-backend-url.com";

export default function Factors() {
  const [factors, setFactors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [factorFilter, setFactorFilter] = useState("All");

  useEffect(() => {
    fetch(`${API_BASE}/agent/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "List my emission factors" })
    })
      .then(res => res.ok ? res.json() : Promise.reject("Failed to fetch factors"))
      .then(resData => {
        setFactors(resData.calculationResults || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.toString());
        setLoading(false);
      });
  }, []);

  const factorsList = factors.map(f => f.name);
  const filteredFactors = factorFilter === "All"
    ? factors
    : factors.filter(f => f.name === factorFilter);

  // Chart data for Bar and Line
  const chartData = filteredFactors.map((f, idx) => ({
    name: f.name || `Factor ${idx + 1}`,
    value: f.value ?? 0
  }));

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Emission Factors</Typography>
        {loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : factors.length === 0 ? (
          <Typography>No factors found.</Typography>
        ) : (
          <>
            {/* Filter dropdown */}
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
            {/* Bar Chart */}
            <Typography variant="h6" sx={{ mt: 3 }}>Emission Factors (Bar)</Typography>
            <Box sx={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#388E3C" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
            {/* Line Chart */}
            <Typography variant="h6" sx={{ mt: 3 }}>Emission Factors (Line)</Typography>
            <Box sx={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <LineChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="value" stroke="#2E7D32" />
                </LineChart>
              </ResponsiveContainer>
            </Box>
            {/* List */}
            <List>
              {filteredFactors.map((factor, idx) => (
                <ListItem key={idx}>
                  <ListItemText
                    primary={factor.name}
                    secondary={`Value: ${factor.value ?? "N/A"}`}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </Paper>
    </Box>
  );
}