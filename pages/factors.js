import React, { useEffect, useState } from "react";
import {
  Box, Paper, Typography, CircularProgress, Alert, Select, MenuItem, FormControl, InputLabel, List, ListItem, ListItemText
} from "@mui/material";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
// Import the API function from utils/apiClient.js to keep API logic centralized
import { fetchFactors } from "../utils/apiClient";

// No need for API_BASE here; it's handled inside apiClient.js

export default function Factors() {
  // State variables for factors list, loading spinner, error display, and filter dropdown
  const [factors, setFactors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [factorFilter, setFactorFilter] = useState("All");

  useEffect(() => {
    // Fetch emission factors from backend via centralized API client
    fetchFactors()
      .then(resData => {
        // If your API structure is different, adjust this line accordingly
        setFactors(resData.calculationResults || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.toString());
        setLoading(false);
      });
  }, []);

  // Extract list of factor names for the filter dropdown
  const factorsList = factors.map(f => f.name);

  // Filtered data for dropdown and charts
  const filteredFactors = factorFilter === "All"
    ? factors
    : factors.filter(f => f.name === factorFilter);

  // Prepare chart data
  const chartData = filteredFactors.map((f, idx) => ({
    name: f.name || `Factor ${idx + 1}`,
    value: f.value ?? 0
  }));

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Emission Factors</Typography>
        {/* Show spinner, error, or content based on state */}
        {loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : factors.length === 0 ? (
          <Typography>No factors found.</Typography>
        ) : (
          <>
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
            {/* List of emission factors */}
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

/*
  === Notes ===

  - All API logic for fetching emission factors is now in utils/apiClient.js (see fetchFactors).
  - The base API URL comes from the environment variable (NEXT_PUBLIC_API_BASE) inside apiClient.js.
  - Do NOT use hardcoded URLs or direct fetch here.
  - For new API endpoints, add a function in apiClient.js and import it here.
  - This pattern makes switching backends and maintaining code much easier!
*/