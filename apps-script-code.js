/**
 * GOOGLE APPS SCRIPT - COMPLETE COURSE FINDER
 * Google Sheet is connnectd to the script
 */

// ============== CONFIGURATION ==============

// Your CourseFinder API Token (REQUIRED)
const API_TOKEN = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ik56a3pPRGc1TkRKQlJVVTVNemd3TWtFMVJEQXpOa0ZDUkRWRE1qSXdSakpHUVVGRlF6Y3dRUSJ9.eyJpc3MiOiJodHRwczovL2tyaXNobmFjb25zdWx0YW50cy5hdXRoMC5jb20vIiwic3ViIjoiTmE1RnpXVTJTUUdZMkZZNktPWExGRHZ2QmtQOGJnVmxAY2xpZW50cyIsImF1ZCI6Imh0dHBzOi8va3Jpc2huYWNvbnN1bHRhbnRzLmF1dGgwLmNvbS9hcGkvdjIvIiwiaWF0IjoxNzcxNDMwOTI4LCJleHAiOjE3NzQwMjI5MjgsInNjb3BlIjoicmVhZDpjbGllbnRfZ3JhbnRzIHJlYWQ6dXNlcnMgdXBkYXRlOnVzZXJzIGRlbGV0ZTp1c2VycyBjcmVhdGU6dXNlcnMgcmVhZDp1c2Vyc19hcHBfbWV0YWRhdGEgdXBkYXRlOnVzZXJzX2FwcF9tZXRhZGF0YSBjcmVhdGU6dXNlcnNfYXBwX21ldGFkYXRhIHJlYWQ6dXNlcl9jdXN0b21fYmxvY2tzIHJlYWQ6Y2xpZW50cyByZWFkOmNsaWVudF9rZXlzIHJlYWQ6Y29ubmVjdGlvbnMgcmVhZDpyZXNvdXJjZV9zZXJ2ZXJzIHJlYWQ6ZGV2aWNlX2NyZWRlbnRpYWxzIHJlYWQ6cnVsZXMgcmVhZDpydWxlc19jb25maWdzIHJlYWQ6aG9va3MgcmVhZDphY3Rpb25zIHJlYWQ6ZW1haWxfcHJvdmlkZXIgcmVhZDpzdGF0cyByZWFkOmluc2lnaHRzIHJlYWQ6dGVuYW50X3NldHRpbmdzIHJlYWQ6bG9ncyByZWFkOmxvZ3NfdXNlcnMgcmVhZDpzaGllbGRzIHJlYWQ6YW5vbWFseV9ibG9ja3MgcmVhZDp0cmlnZ2VycyByZWFkOmdyYW50cyByZWFkOmd1YXJkaWFuX2ZhY3RvcnMgdXBkYXRlOmd1YXJkaWFuX2ZhY3RvcnMgcmVhZDpndWFyZGlhbl9lbnJvbGxtZW50cyBkZWxldGU6Z3VhcmRpYW5fZW5yb2xsbWVudHMgcmVhZDp1c2VyX2lkcF90b2tlbnMgcmVhZDpjdXN0b21fZG9tYWlucyByZWFkOmVtYWlsX3RlbXBsYXRlcyByZWFkOm1mYV9wb2xpY2llcyByZWFkOnJvbGVzIHJlYWQ6cHJvbXB0cyByZWFkOmJyYW5kaW5nIHJlYWQ6bG9nX3N0cmVhbXMgcmVhZDpzaWduaW5nX2tleXMgcmVhZDpsaW1pdHMgcmVhZDpyb2xlX21lbWJlcnMgcmVhZDplbnRpdGxlbWVudHMgcmVhZDphdHRhY2tfcHJvdGVjdGlvbiByZWFkOm9yZ2FuaXphdGlvbnMgcmVhZDpvcmdhbml6YXRpb25fbWVtYmVycyByZWFkOm9yZ2FuaXphdGlvbl9jb25uZWN0aW9ucyByZWFkOm9yZ2FuaXphdGlvbl9tZW1iZXJfcm9sZXMgcmVhZDpvcmdhbml6YXRpb25faW52aXRhdGlvbnMgcmVhZDpvcmdhbml6YXRpb25zX3N1bW1hcnkgcmVhZDphdXRoZW50aWNhdGlvbl9tZXRob2RzIHJlYWQ6Y2xpZW50X2NyZWRlbnRpYWxzIGNyZWF0ZTpjbGllbnRfY3JlZGVudGlhbHMiLCJndHkiOiJjbGllbnQtY3JlZGVudGlhbHMiLCJhenAiOiJOYTVGeldVMlNRR1kyRlk2S09YTEZEdnZCa1A4YmdWbCJ9.g2EdsDOj_pWS_oLfVnbs6xR6CvaFiZsIqyuhoNF_TtDW4HkIIGL4w-W26OrCsxZBZeaQmEdznCAENpCxYMX2tkpmdXYbN8HE-Op7rsTzJb03zYIxA7k02bvD-2w1V43hKal9Nm4d5nQEB6WF2tFuQzQPmnqR0dk7-yg_gUfRLAR7sKWI8BtHQDmnvjLHV_OnYGjRof8Dk4sQ8bJGFNw1j37Q0XiIQzfO9dkLcRxolIWwVHngCRB9mI3vyx3qQq16CCpOnqKYYH403HRFx_ata9p9cb6Y1luwC-vgNRr5HSel1S-Dis8-JXQMR7cLnAtdM1XkJkb1dYObEEMfe73bBg';

// IMPORTANT: Set your Google Sheet ID here!
// Get it from your sheet URL: https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
const SPREADSHEET_ID = '1PKMksYyxkMQS-c2e1TUfrG5zxL9TC5D4gx1aFRei8z8';

// Search Filters 
const SEARCH_FILTERS = {
  intake: ['Sep'],           // Options: All, Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec, Spring, Summer, Fall, Winter
  year: '2026',              // Year
  studentNationalityId: 99,  // 99 = India (see COUNTRY_MAP below)
  country: [38],             // Countries to search: 38 = Canada (see COUNTRY_MAP below)
};

// Headers for the spreadsheet
const HEADERS = [
  'ID',
  'Name', 
  'Study Level',
  'Duration (Months)',
  'Campus',
  'Country',
  'State',
  'University',
  'Amount',
  'Currency',
  'Application Fee',
  'Deadline',
  'Entry Requirement',
  'Scholarship Details'
];

// Country ID Reference (common ones)
const COUNTRY_MAP = {
  2:'Australia',
  3: 'Canada',
  4: 'United Kingdom',
  5: 'New Zealand',
  6: 'Singapore',
  7: 'United Arab Emirates',
  8: 'Ireland',
  9: 'Germany',
  10: 'France',
  11: 'Sweden',
  12: 'Netherlands',
  15: 'Finland',
  23: 'Poland',
  25: 'Malaysia',
  38: 'Japan',
  99: 'India',
};

// ============== MAIN FUNCTION ==============

/**
 * Main function - Run this to fetch courses and write to sheet
 * Click Run > fetchCourses in Apps Script editor
 */
function fetchCourses() {
  Logger.log('Starting Course Finder...');
  Logger.log('Filters: ' + JSON.stringify(SEARCH_FILTERS));
  
  try {
    // Fetch data from API
    const courses = searchCourses(SEARCH_FILTERS);
    Logger.log('Fetched ' + courses.length + ' courses');
    
    if (courses.length === 0) {
      Logger.log('No courses found with the given filters');
      return;
    }
    
    // Write to sheet using SPREADSHEET_ID
    writeToSheet(courses);
    
    Logger.log('Successfully wrote ' + courses.length + ' courses to sheet!');
    Logger.log('View at: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
    
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    throw error;
  }
}

// ============== API FUNCTIONS ==============

/**
 * Search courses from CourseFinder API
 * @param {Object} filters - Search filters
 * @returns {Array} - Array of course objects
 */
function searchCourses(filters) {
  const url = 'https://api.coursefinder.ai/cf/v3/search-program/courses';
  
  const apiFilters = {
    'intake': filters.intake,
    'year': String(filters.year),
    'student-nationality-id': filters.studentNationalityId,
    'country': filters.country
  };
  
  const requestBody = { filters: apiFilters };
  
  const options = {
    'method': 'POST',
    'contentType': 'application/json',
    'headers': {
      'Authorization': 'Bearer ' + API_TOKEN,
      'x-userid': '6f2e063c-9c80-4adc-ae2d-55c96616ea6d',
      'Accept': 'application/json'
    },
    'payload': JSON.stringify(requestBody),
    'muteHttpExceptions': true
  };
  
  Logger.log('Calling API...');
  const response = UrlFetchApp.fetch(url, options);
  const responseCode = response.getResponseCode();
  
  if (responseCode !== 200) {
    throw new Error('API returned status ' + responseCode + ': ' + response.getContentText());
  }
  
  const result = JSON.parse(response.getContentText());
  return result.data || result.courses || [];
}

// ============== SHEET FUNCTIONS ==============

/**
 * Write courses to the sheet using SPREADSHEET_ID
 * @param {Array} courses - Array of course objects
 */
function writeToSheet(courses) {
  // Open spreadsheet by ID (works when running from editor)
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[1]; // Use second sheet (index 1)
  
  // Clear existing data
  sheet.clear();
  
  // Write headers
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#4285f4');
  sheet.getRange(1, 1, 1, HEADERS.length).setFontColor('white');
  
  // Transform courses to rows
  const rows = courses.map(function(course) {
    return [
      course.Id || '',
      course.Name || '',
      course.Studylvl || '',
      course.Duration || '',
      course.Campus || '',
      course.universityCountry || '',
      course.universityState || '',
      course.universityName || '',
      course.Amount || '',
      course.Currency || course.CurrencyCode || '',
      course.ApplicationFeeAmt || '0',
      course.ApplicationDeadline || '',
      course.EntryRequirement || '',
      course.ScholarshipDeatil || ''
    ];
  });
  
  // Write data starting from row 2
  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);
  }
  
  // Auto-resize columns
  for (var i = 1; i <= HEADERS.length; i++) {
    sheet.autoResizeColumn(i);
  }
  
  // Freeze header row
  sheet.setFrozenRows(1);
}

// ============== MENU FUNCTIONS ==============

/**
 * Creates a custom menu when the spreadsheet opens
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Course Finder')
    .addItem('Fetch Courses', 'fetchCourses')
    .addItem('View Filters', 'showFilters')
    .addToUi();
}

/**
 * Show current filter settings
 */
function showFilters() {
  const filterInfo = 
    'Current Search Filters:\\n\\n' +
    'Intake: ' + SEARCH_FILTERS.intake.join(', ') + '\\n' +
    'Year: ' + SEARCH_FILTERS.year + '\\n' +
    'Student Nationality: ' + (COUNTRY_MAP[SEARCH_FILTERS.studentNationalityId] || SEARCH_FILTERS.studentNationalityId) + '\\n' +
    'Countries: ' + SEARCH_FILTERS.country.map(function(id) { return COUNTRY_MAP[id] || id; }).join(', ');
  
  SpreadsheetApp.getUi().alert(filterInfo);
}
