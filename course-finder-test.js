import { CourseFinder, COUNTRY_MAP } from './course-finder-lib.js';
import { GoogleSheetsService } from './google-sheets-service.js';

// You need a valid API token to make actual requests
const API_TOKEN = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ik56a3pPRGc1TkRKQlJVVTVNemd3TWtFMVJEQXpOa0ZDUkRWRE1qSXdSakpHUVVGRlF6Y3dRUSJ9.eyJpc3MiOiJodHRwczovL2tyaXNobmFjb25zdWx0YW50cy5hdXRoMC5jb20vIiwic3ViIjoiTmE1RnpXVTJTUUdZMkZZNktPWExGRHZ2QmtQOGJnVmxAY2xpZW50cyIsImF1ZCI6Imh0dHBzOi8va3Jpc2huYWNvbnN1bHRhbnRzLmF1dGgwLmNvbS9hcGkvdjIvIiwiaWF0IjoxNzcxNDMwOTI4LCJleHAiOjE3NzQwMjI5MjgsInNjb3BlIjoicmVhZDpjbGllbnRfZ3JhbnRzIHJlYWQ6dXNlcnMgdXBkYXRlOnVzZXJzIGRlbGV0ZTp1c2VycyBjcmVhdGU6dXNlcnMgcmVhZDp1c2Vyc19hcHBfbWV0YWRhdGEgdXBkYXRlOnVzZXJzX2FwcF9tZXRhZGF0YSBjcmVhdGU6dXNlcnNfYXBwX21ldGFkYXRhIHJlYWQ6dXNlcl9jdXN0b21fYmxvY2tzIHJlYWQ6Y2xpZW50cyByZWFkOmNsaWVudF9rZXlzIHJlYWQ6Y29ubmVjdGlvbnMgcmVhZDpyZXNvdXJjZV9zZXJ2ZXJzIHJlYWQ6ZGV2aWNlX2NyZWRlbnRpYWxzIHJlYWQ6cnVsZXMgcmVhZDpydWxlc19jb25maWdzIHJlYWQ6aG9va3MgcmVhZDphY3Rpb25zIHJlYWQ6ZW1haWxfcHJvdmlkZXIgcmVhZDpzdGF0cyByZWFkOmluc2lnaHRzIHJlYWQ6dGVuYW50X3NldHRpbmdzIHJlYWQ6bG9ncyByZWFkOmxvZ3NfdXNlcnMgcmVhZDpzaGllbGRzIHJlYWQ6YW5vbWFseV9ibG9ja3MgcmVhZDp0cmlnZ2VycyByZWFkOmdyYW50cyByZWFkOmd1YXJkaWFuX2ZhY3RvcnMgdXBkYXRlOmd1YXJkaWFuX2ZhY3RvcnMgcmVhZDpndWFyZGlhbl9lbnJvbGxtZW50cyBkZWxldGU6Z3VhcmRpYW5fZW5yb2xsbWVudHMgcmVhZDp1c2VyX2lkcF90b2tlbnMgcmVhZDpjdXN0b21fZG9tYWlucyByZWFkOmVtYWlsX3RlbXBsYXRlcyByZWFkOm1mYV9wb2xpY2llcyByZWFkOnJvbGVzIHJlYWQ6cHJvbXB0cyByZWFkOmJyYW5kaW5nIHJlYWQ6bG9nX3N0cmVhbXMgcmVhZDpzaWduaW5nX2tleXMgcmVhZDpsaW1pdHMgcmVhZDpyb2xlX21lbWJlcnMgcmVhZDplbnRpdGxlbWVudHMgcmVhZDphdHRhY2tfcHJvdGVjdGlvbiByZWFkOm9yZ2FuaXphdGlvbnMgcmVhZDpvcmdhbml6YXRpb25fbWVtYmVycyByZWFkOm9yZ2FuaXphdGlvbl9jb25uZWN0aW9ucyByZWFkOm9yZ2FuaXphdGlvbl9tZW1iZXJfcm9sZXMgcmVhZDpvcmdhbml6YXRpb25faW52aXRhdGlvbnMgcmVhZDpvcmdhbml6YXRpb25zX3N1bW1hcnkgcmVhZDphdXRoZW50aWNhdGlvbl9tZXRob2RzIHJlYWQ6Y2xpZW50X2NyZWRlbnRpYWxzIGNyZWF0ZTpjbGllbnRfY3JlZGVudGlhbHMiLCJndHkiOiJjbGllbnQtY3JlZGVudGlhbHMiLCJhenAiOiJOYTVGeldVMlNRR1kyRlk2S09YTEZEdnZCa1A4YmdWbCJ9.g2EdsDOj_pWS_oLfVnbs6xR6CvaFiZsIqyuhoNF_TtDW4HkIIGL4w-W26OrCsxZBZeaQmEdznCAENpCxYMX2tkpmdXYbN8HE-Op7rsTzJb03zYIxA7k02bvD-2w1V43hKal9Nm4d5nQEB6WF2tFuQzQPmnqR0dk7-yg_gUfRLAR7sKWI8BtHQDmnvjLHV_OnYGjRof8Dk4sQ8bJGFNw1j37Q0XiIQzfO9dkLcRxolIWwVHngCRB9mI3vyx3qQq16CCpOnqKYYH403HRFx_ata9p9cb6Y1luwC-vgNRr5HSel1S-Dis8-JXQMR7cLnAtdM1XkJkb1dYObEEMfe73bBg';

// Configuration
const WRITE_TO_GOOGLE_SHEETS = true; // Set to false to skip Google Sheets

const finder = new CourseFinder({ token: API_TOKEN });
const sheetsService = new GoogleSheetsService();

console.log('Available countries:', Object.values(COUNTRY_MAP).join(', '));
console.log('');

// Search filters - fetches all programs for the given country and year
const searchFilters = {
  intake: ['Sep'],
  year: 2026,
  studentNationalityId: 99,  // India
  country: [38],             // Canada (38)
};

console.log('Searching with filters:', JSON.stringify(searchFilters, null, 2));
console.log('');

async function main() {
  try {
    // Initialize Google Sheets service if enabled
    if (WRITE_TO_GOOGLE_SHEETS) {
      await sheetsService.initialize();
      console.log('');
    }

    // Search for courses
    const result = await finder.searchCourses(searchFilters);
    const totalCount = result.data?.length ?? result?.courses?.length ?? result?.total ?? 0;
    
    console.log(totalCount, 'is the total data searched');
    console.log('');
    console.log('API Response:');
    console.log(JSON.stringify(result, null, 2));

    // Write to Google Sheets if enabled
    if (WRITE_TO_GOOGLE_SHEETS) {
      console.log('');
      console.log('Writing data to Google Sheet...');
      await sheetsService.writeCourseData(result);
      console.log('');
      console.log('Data successfully written to Google Sheet!');
      console.log('View at: https://docs.google.com/spreadsheets/d/1PKMksYyxkMQS-c2e1TUfrG5zxL9TC5D4gx1aFRei8z8/edit?gid=984261385');
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
