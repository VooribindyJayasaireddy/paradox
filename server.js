const express = require('express');
const cors = require('cors');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Excel file path
const EXCEL_FILE_PATH = './workshop_registrations.xlsx';

// Function to read existing Excel data
function readExistingData() {
  try {
    if (fs.existsSync(EXCEL_FILE_PATH)) {
      const workbook = XLSX.readFile(EXCEL_FILE_PATH);
      const worksheet = workbook.Sheets['Workshop Registrations'];
      const data = XLSX.utils.sheet_to_json(worksheet);
      return data;
    }
  } catch (error) {
    console.error('Error reading existing data:', error);
  }
  return [];
}

// Function to save data to Excel
function saveToExcel(newRegistration) {
  try {
    // Read existing data
    let existingData = readExistingData();
    
    // Add new registration
    existingData.push({
      'Registration Date': new Date(newRegistration.registrationDate).toLocaleString(),
      'Full Name': newRegistration.name,
      'ID Number': newRegistration.idNumber,
      'Email Address': newRegistration.email
    });
    
    // Create new workbook
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(existingData);
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Workshop Registrations');
    
    // Write to file
    XLSX.writeFile(workbook, EXCEL_FILE_PATH);
    
    console.log('Registration saved to Excel:', newRegistration.name);
    return true;
  } catch (error) {
    console.error('Error saving to Excel:', error);
    return false;
  }
}

// API endpoint to handle registration
app.post('/api/register', (req, res) => {
  try {
    const { name, idNumber, email, registrationDate } = req.body;
    
    // Validate required fields
    if (!name || !idNumber || !email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields' 
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email format' 
      });
    }
    
    // Prepare registration data
    const registrationData = {
      name: name.trim(),
      idNumber: idNumber.trim(),
      email: email.trim(),
      registrationDate: registrationDate || new Date().toISOString()
    };
    
    // Save to Excel
    const saved = saveToExcel(registrationData);
    
    if (saved) {
      res.json({ 
        success: true, 
        message: 'Registration saved successfully',
        data: registrationData
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: 'Failed to save registration' 
      });
    }
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// API endpoint to get all registrations
app.get('/api/registrations', (req, res) => {
  try {
    const data = readExistingData();
    res.json({ 
      success: true, 
      data: data,
      count: data.length
    });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch registrations' 
    });
  }
});

// API endpoint to download Excel file
app.get('/api/download-excel', (req, res) => {
  try {
    if (fs.existsSync(EXCEL_FILE_PATH)) {
      res.download(EXCEL_FILE_PATH, 'workshop_registrations.xlsx');
    } else {
      res.status(404).json({ 
        success: false, 
        message: 'No registrations found' 
      });
    }
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to download file' 
    });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', '54.236.87.170', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Server accessible at http://54.236.87.170:${PORT}`);
  console.log('Workshop registration system ready!');
  console.log('Excel file will be saved as:', EXCEL_FILE_PATH);
});
