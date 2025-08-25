// pages/Upload.js
import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Upload = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dataType, setDataType] = useState('');

  const steps = ['Select Data Type', 'Upload File', 'Review & Submit'];

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = () => {
    // In a real application, this would upload the file to a server
    console.log('Submitting:', { dataType, file: selectedFile });
    alert('File uploaded successfully!');
    setActiveStep(0);
    setSelectedFile(null);
    setDataType('');
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <FormControl fullWidth className="mt-4">
            <InputLabel id="data-type-label">Data Type</InputLabel>
            <Select
              labelId="data-type-label"
              value={dataType}
              label="Data Type"
              onChange={(e) => setDataType(e.target.value)}
            >
              <MenuItem value="energy">Energy Consumption</MenuItem>
              <MenuItem value="transportation">Transportation</MenuItem>
              <MenuItem value="waste">Waste Management</MenuItem>
              <MenuItem value="water">Water Usage</MenuItem>
            </Select>
          </FormControl>
        );
      case 1:
        return (
          <Box className="mt-6 text-center">
            <input
              accept=".csv,.xlsx,.xls"
              style={{ display: 'none' }}
              id="raised-button-file"
              type="file"
              onChange={handleFileChange}
            />
            <label htmlFor="raised-button-file">
              <Button
                variant="outlined"
                component="span"
                startIcon={<CloudUploadIcon />}
                className="mb-4"
              >
                Select File
              </Button>
            </label>
            {selectedFile && (
              <Typography variant="body1" className="mt-4">
                Selected file: {selectedFile.name}
              </Typography>
            )}
            <Typography variant="body2" className="mt-2 text-gray-500">
              Supported formats: CSV, XLSX, XLS
            </Typography>
          </Box>
        );
      case 2:
        return (
          <Box className="mt-4">
            <Typography variant="h6" className="mb-2">
              Review your submission:
            </Typography>
            <Typography variant="body1">
              Data Type: <strong>{dataType}</strong>
            </Typography>
            <Typography variant="body1">
              File: <strong>{selectedFile?.name}</strong>
            </Typography>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="md" className="py-8">
      <Typography variant="h4" component="h1" className="text-center mb-6 font-semibold text-green-700">
        Upload Carbon Data
      </Typography>
      
      <Paper className="p-6 rounded-xl shadow-lg">
        <Stepper activeStep={activeStep} className="mb-6">
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        <Box className="my-4">
          {getStepContent(activeStep)}
        </Box>
        
        <Box className="flex justify-between mt-8">
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            className="rounded-lg"
          >
            Back
          </Button>
          <Button
            variant="contained"
            onClick={activeStep === steps.length - 1 ? handleSubmit : handleNext}
            className="bg-green-600 hover:bg-green-700 rounded-lg"
            disabled={(activeStep === 0 && !dataType) || (activeStep === 1 && !selectedFile)}
          >
            {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </Box>
      </Paper>

      {/* Additional Information */}
      <Box className="mt-12 p-6 bg-blue-50 rounded-xl">
        <Typography variant="h6" className="mb-3 font-semibold text-blue-700">
          Data Requirements
        </Typography>
        <Typography variant="body2" className="text-gray-600 mb-2">
          • Ensure your data includes timestamps for accurate time series analysis
        </Typography>
        <Typography variant="body2" className="text-gray-600 mb-2">
          • Include measurement units (kg, tons, kWh, etc.) for proper calculations
        </Typography>
        <Typography variant="body2" className="text-gray-600">
          • For transportation data, please include distance traveled and vehicle type
        </Typography>
      </Box>
    </Container>
  );
};

export default Upload;