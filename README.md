# Paradox Workshop Registration System

A web-based registration system for the Paradox Cinema Club workshop that saves registration data to an Excel file on the server.

## Features

- Beautiful, responsive registration form
- Server-side Excel file generation
- Real-time data validation
- Animated UI with glass morphism effects
- Multiple navigation options (pagination buttons, direct links)

## Setup Instructions

### 1. Install Node.js
Make sure you have Node.js installed on your system. Download from [nodejs.org](https://nodejs.org/)

### 2. Install Dependencies
Open terminal/command prompt in the project directory and run:
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```

The server will start on `http://localhost:3000`

### 4. Access the Application
- Main page: `http://localhost:3000/index.html`
- Registration form: `http://localhost:3000/workshopform.html`

## How It Works

1. **User Registration**: Users fill out the registration form with:
   - Full Name
   - ID Number
   - Email Address

2. **Data Processing**: The server receives the data via POST request to `/api/register`

3. **Excel Generation**: The server automatically:
   - Reads existing registrations from `workshop_registrations.xlsx`
   - Adds the new registration
   - Saves the updated Excel file

4. **File Location**: The Excel file is saved as `workshop_registrations.xlsx` in the project root directory

## API Endpoints

- `POST /api/register` - Submit new registration
- `GET /api/registrations` - Get all registrations (JSON)
- `GET /api/download-excel` - Download the Excel file

## Navigation Features

- **Pagination Buttons**:
  - 01: Default state
  - 02: Opens manga modal
  - 03: Opens YouTube
  - 04: Opens registration form
  - 05: Default state

- **Direct Links**:
  - "Join workshop" button in hero section
  - "Manga" link in navigation

## File Structure

```
paradox/
├── index.html              # Main page
├── workshopform.html       # Registration form
├── server.js              # Node.js server
├── package.json           # Dependencies
├── workshop_registrations.xlsx  # Generated Excel file
├── hi.jpg                 # Manga image
└── gemini.png            # Background image
```

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## Notes

- The Excel file is automatically created when the first registration is submitted
- All registrations are appended to the same Excel file
- The system includes data validation and error handling
- The UI is fully responsive and includes smooth animations
