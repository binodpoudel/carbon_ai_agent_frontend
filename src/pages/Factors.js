// pages/Factors.js
import React from 'react';
import {
  Container,
  Typography,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Chip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Factors = () => {
  // Sample factors data
  const factors = [
    {
      category: 'Energy Consumption',
      factors: [
        { name: 'Electricity Usage', impact: 'High', trend: 'Decreasing', reduction: '15%' },
        { name: 'Natural Gas', impact: 'Medium', trend: 'Stable', reduction: '5%' },
        { name: 'Fuel Oil', impact: 'Low', trend: 'Decreasing', reduction: '25%' },
      ],
      description: 'Energy consumption from various sources contributes significantly to your carbon footprint. Switching to renewable sources can dramatically reduce emissions.',
    },
    {
      category: 'Transportation',
      factors: [
        { name: 'Employee Commuting', impact: 'Medium', trend: 'Stable', reduction: '10%' },
        { name: 'Business Travel', impact: 'High', trend: 'Decreasing', reduction: '30%' },
        { name: 'Logistics', impact: 'High', trend: 'Increasing', reduction: '5%' },
      ],
      description: 'Transportation emissions come from vehicle use, air travel, and logistics. Electrification and efficiency improvements can reduce impact.',
    },
    {
      category: 'Waste Management',
      factors: [
        { name: 'Landfill Waste', impact: 'Medium', trend: 'Decreasing', reduction: '20%' },
        { name: 'Recycling Rate', impact: 'Low', trend: 'Improving', reduction: 'N/A' },
        { name: 'Composting', impact: 'Low', trend: 'Improving', reduction: 'N/A' },
      ],
      description: 'Waste decomposition produces methane, a potent greenhouse gas. Reducing waste and improving recycling can mitigate these emissions.',
    },
    {
      category: 'Water Usage',
      factors: [
        { name: 'Water Heating', impact: 'Medium', trend: 'Stable', reduction: '8%' },
        { name: 'Water Treatment', impact: 'Low', trend: 'Stable', reduction: '3%' },
      ],
      description: 'Water pumping, heating, and treatment require energy, contributing indirectly to emissions. Conservation measures reduce both water and energy use.',
    },
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'error';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'default';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'Increasing': return 'error';
      case 'Decreasing': return 'success';
      case 'Stable': return 'warning';
      case 'Improving': return 'success';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" className="py-8">
      <Typography variant="h4" component="h1" className="mb-2 font-semibold text-green-700">
        Emission Factors
      </Typography>
      <Typography variant="body1" className="mb-8 text-gray-600">
        Understand the various factors contributing to your carbon footprint and track progress in reduction efforts.
      </Typography>

      {factors.map((factorCategory, index) => (
        <Accordion key={index} className="mb-4 rounded-lg shadow-md">
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            className="bg-green-50 hover:bg-green-100 rounded-t-lg"
          >
            <Typography variant="h6" className="font-semibold">
              {factorCategory.category}
            </Typography>
          </AccordionSummary>
          <AccordionDetails className="bg-white rounded-b-lg">
            <Typography variant="body2" className="mb-4 text-gray-600">
              {factorCategory.description}
            </Typography>
            
            <Grid container spacing={2} className="mb-3">
              <Grid item xs={12} sm={3}>
                <Typography variant="subtitle2" className="font-semibold">
                  Factor
                </Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Typography variant="subtitle2" className="font-semibold">
                  Impact
                </Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Typography variant="subtitle2" className="font-semibold">
                  Trend
                </Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Typography variant="subtitle2" className="font-semibold">
                  Reduction
                </Typography>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="subtitle2" className="font-semibold">
                  Actions
                </Typography>
              </Grid>
            </Grid>
            
            {factorCategory.factors.map((factor, fIndex) => (
              <Grid container spacing={2} key={fIndex} className="mb-3 py-2 border-b border-gray-100">
                <Grid item xs={12} sm={3}>
                  <Typography variant="body2">
                    {factor.name}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Chip 
                    label={factor.impact} 
                    size="small" 
                    color={getImpactColor(factor.impact)}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Chip 
                    label={factor.trend} 
                    size="small" 
                    color={getTrendColor(factor.trend)}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Typography variant="body2">
                    {factor.reduction}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Chip 
                    label="View Details" 
                    size="small" 
                    variant="outlined"
                    clickable
                    className="cursor-pointer"
                  />
                </Grid>
              </Grid>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}

      {/* Information Box */}
      <Box className="mt-8 p-6 bg-blue-50 rounded-xl">
        <Typography variant="h6" className="mb-3 font-semibold text-blue-700">
          Understanding Emission Factors
        </Typography>
        <Typography variant="body2" className="text-gray-600 mb-2">
          Emission factors are coefficients that quantify the amount of greenhouse gases emitted per unit of activity. They are essential for calculating carbon footprints based on operational data.
        </Typography>
        <Typography variant="body2" className="text-gray-600">
          The factors shown here are based on standard methodologies like the GHG Protocol and IPCC guidelines, customized for your organization's specific activities.
        </Typography>
      </Box>
    </Container>
  );
};

export default Factors;