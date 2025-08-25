// pages/Dashboard.js
import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

const Dashboard = () => {
  // Sample data for charts
  const monthlyData = [
    { name: 'Jan', emissions: 45 },
    { name: 'Feb', emissions: 52 },
    { name: 'Mar', emissions: 48 },
    { name: 'Apr', emissions: 39 },
    { name: 'May', emissions: 35 },
    { name: 'Jun', emissions: 32 },
  ];

  const categoryData = [
    { name: 'Energy', value: 45 },
    { name: 'Transportation', value: 30 },
    { name: 'Waste', value: 15 },
    { name: 'Water', value: 10 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const progressValue = 65; // Example progress value

  return (
    <Container maxWidth="xl" className="py-8">
      <Typography variant="h4" component="h1" className="mb-6 font-semibold text-green-700">
        Carbon Emissions Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={4} className="mb-8">
        <Grid item xs={12} md={3}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent className="text-center">
              <Typography variant="h3" component="div" className="font-bold text-green-600">
                32t
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Total CO₂ Emissions
              </Typography>
              <Typography variant="body2" className="text-green-500 mt-2">
                ↓ 12% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent className="text-center">
              <Typography variant="h3" component="div" className="font-bold text-blue-600">
                15t
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Monthly Average
              </Typography>
              <Typography variant="body2" className="text-red-500 mt-2">
                ↑ 5% from target
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent className="text-center">
              <Typography variant="h3" component="div" className="font-bold text-orange-600">
                65%
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Goal Progress
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={progressValue} 
                className="mt-2 rounded-lg"
                color="success"
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent className="text-center">
              <Typography variant="h3" component="div" className="font-bold text-purple-600">
                8
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Data Sources
              </Typography>
              <Typography variant="body2" className="text-green-500 mt-2">
                ✔ All active
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={4} className="mb-8">
        <Grid item xs={12} md={8}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent>
              <Typography variant="h6" className="mb-4 font-semibold">
                Monthly Emissions Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis label={{ value: 'CO₂ (tons)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="emissions"
                    stroke="#2E7D32"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent>
              <Typography variant="h6" className="mb-4 font-semibold">
                Emissions by Category
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Additional Data Section */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent>
              <Typography variant="h6" className="mb-4 font-semibold">
                Reduction Initiatives Progress
              </Typography>
              <Box className="mb-4">
                <Typography variant="body2" className="mb-1">
                  Renewable Energy Transition
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={75} 
                  className="rounded-lg mb-3"
                  color="success"
                />
              </Box>
              <Box className="mb-4">
                <Typography variant="body2" className="mb-1">
                  Fleet Electrification
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={40} 
                  className="rounded-lg mb-3"
                  color="warning"
                />
              </Box>
              <Box className="mb-4">
                <Typography variant="body2" className="mb-1">
                  Waste Reduction Program
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={90} 
                  className="rounded-lg mb-3"
                  color="success"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="rounded-xl shadow-lg h-full">
            <CardContent>
              <Typography variant="h6" className="mb-4 font-semibold">
                Projected vs Actual Emissions
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={[
                    { name: 'Q1', projected: 50, actual: 45 },
                    { name: 'Q2', projected: 45, actual: 40 },
                    { name: 'Q3', projected: 40, actual: 35 },
                    { name: 'Q4', projected: 35, actual: 32 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="projected" fill="#8884d8" />
                  <Bar dataKey="actual" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;