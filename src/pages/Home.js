// pages/Home.js
import React from 'react';
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container maxWidth="xl" className="py-8">
      {/* Hero Section */}
      <Box className="text-center py-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl mb-12">
        <Typography variant="h2" component="h1" className="font-bold mb-4 text-green-700">
          Carbon Emissions Tracker
        </Typography>
        <Typography variant="h5" component="p" className="mb-8 text-gray-600 max-w-2xl mx-auto">
          Monitor, analyze, and reduce your carbon footprint with our comprehensive dashboard and analytics tools.
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/dashboard"
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold"
        >
          View Dashboard
        </Button>
      </Box>

      {/* Features Section */}
      <Typography variant="h4" component="h2" className="text-center mb-8 font-semibold text-gray-800">
        Key Features
      </Typography>
      <Grid container spacing={4} className="mb-12">
        <Grid item xs={12} md={4}>
          <Card className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg">
            <CardContent className="text-center p-6">
              <div className="text-green-500 text-5xl mb-4">📊</div>
              <Typography variant="h5" component="h3" className="mb-3 font-semibold">
                Data Visualization
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Interactive charts and graphs to visualize your carbon emissions data and trends over time.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg">
            <CardContent className="text-center p-6">
              <div className="text-green-500 text-5xl mb-4">📤</div>
              <Typography variant="h5" component="h3" className="mb-3 font-semibold">
                Easy Data Upload
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Upload your emissions data in various formats with our user-friendly interface.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg">
            <CardContent className="text-center p-6">
              <div className="text-green-500 text-5xl mb-4">🌍</div>
              <Typography variant="h5" component="h3" className="mb-3 font-semibold">
                Impact Analysis
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                Understand the environmental impact of your activities and identify areas for improvement.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Call to Action */}
      <Box className="text-center py-10 bg-green-50 rounded-xl">
        <Typography variant="h4" component="h2" className="mb-4 font-semibold text-green-700">
          Ready to get started?
        </Typography>
        <Typography variant="body1" className="mb-6 text-gray-600 max-w-xl mx-auto">
          Upload your data today and begin your journey towards reducing your carbon footprint.
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/upload"
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold"
        >
          Upload Data
        </Button>
      </Box>
    </Container>
  );
};

export default Home;