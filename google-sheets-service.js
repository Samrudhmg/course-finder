/**
 * Google Sheets Service using Google Apps Script Web App
 * 
 * This is a FREE alternative - no Google Cloud, no credit card required!
 * Follow SETUP.md to create your Apps Script web app.
 */

// Set your Web App URL here after following SETUP.md
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyHs5e1emAokUl5HLUQ90Tp10VKWr_mioViORFoQcpHmKt454RQmKUnDHpvNjnYYblmvA/exec';

export class GoogleSheetsService {
  /**
   * @param {Object} options
   * @param {string} [options.webAppUrl] - Google Apps Script Web App URL
   */
  constructor(options = {}) {
    this.webAppUrl = options.webAppUrl || WEB_APP_URL;
  }

  /**
   * Initialize the service (validates URL is set)
   */
  async initialize() {
    if (!this.webAppUrl) {
      throw new Error(
        'Missing Web App URL!\n' +
        'Please follow SETUP.md to create a Google Apps Script and set the URL in google-sheets-service.js'
      );
    }
    console.log('Google Sheets service initialized');
  }

  /**
   * Write course data to the sheet via Apps Script
   * @param {Object} apiResponse - Response from CourseFinder API
   */
  async writeCourseData(apiResponse) {
    const courses = apiResponse.data || apiResponse.courses || [];
    
    if (!courses.length) {
      console.log('No courses to write');
      return;
    }

    // Transform courses to simple array format matching API response
    const rows = courses.map(course => [
      course.Id || '',
      course.Name || '',
      course.Studylvl || '',           // Text: "Postgraduate", "Undergraduate"
      course.Duration || '',
      course.Campus || '',
      course.universityCountry || '',   // Text: "United States of America"
      course.universityName || '',      // University name
    ]);

    console.log(`Sending ${rows.length} courses to Google Sheet...`);

    // Send to Google Apps Script Web App
    const response = await fetch(this.webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain', // Apps Script requires this
      },
      body: JSON.stringify({ rows }),
    });

    const result = await response.text();
    
    try {
      const json = JSON.parse(result);
      if (json.error) {
        throw new Error(`Sheet error: ${json.error}`);
      }
      console.log(`Successfully wrote ${json.rowsWritten || rows.length} courses to Google Sheet`);
      return json;
    } catch (e) {
      // If response isn't JSON, check if it contains success indicators
      if (result.includes('success') || result.includes('Success')) {
        console.log(`Successfully wrote ${rows.length} courses to Google Sheet`);
        return { success: true };
      }
      throw new Error(`Failed to write to sheet: ${result}`);
    }
  }
}
