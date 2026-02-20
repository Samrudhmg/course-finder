# Google Sheets Setup Guide (FREE - No Credit Card Required!)

This guide uses **Google Apps Script** - completely free, built into Google Sheets.

## Step 1: Open Your Google Sheet

1. Go to: https://docs.google.com/spreadsheets/d/1PKMksYyxkMQS-c2e1TUfrG5zxL9TC5D4gx1aFRei8z8/edit
2. Make sure you're signed in to Google

## Step 2: Open Apps Script Editor

1. Click **Extensions** menu (top menu bar)
2. Click **Apps Script**
3. A new tab opens with the script editor

## Step 3: Add the Script Code

1. Delete any existing code in the editor
2. Open the file `apps-script-code.js` from this project
3. Copy ALL the code from that file
4. Paste it into the Apps Script editor
5. Click **File** → **Save** (or Ctrl+S)
6. Name the project: `Course Finder API`

## Step 4: Deploy as Web App

1. Click **Deploy** button (top right, blue)
2. Click **New deployment**
3. Click the gear icon ⚙️ next to "Select type"
4. Select **Web app**
5. Fill in:
   - **Description**: `Course Finder API`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
6. Click **Deploy**
7. Click **Authorize access**
8. Choose your Google account
9. Click **Advanced** → **Go to Course Finder API (unsafe)**
10. Click **Allow**
11. **COPY THE WEB APP URL** (looks like: `https://script.google.com/macros/s/xxxxx/exec`)

## Step 5: Add URL to Your Project

1. Open `google-sheets-service.js` in this project
2. Find this line at the top:
   ```javascript
   const WEB_APP_URL = '';
   ```
3. Paste your URL between the quotes:
   ```javascript
   const WEB_APP_URL = 'https://script.google.com/macros/s/YOUR_URL_HERE/exec';
   ```
4. Save the file

## Step 6: Run the Application

```bash
pnpm start
```

Data will be written to the **second sheet** in your spreadsheet!

---

## Troubleshooting

### "Missing Web App URL" error
You haven't added the URL to `google-sheets-service.js`. Follow Step 5.

### "Authorization required" error  
Re-do Step 4 and make sure you clicked "Allow" for permissions.

### Data not appearing in second sheet
Make sure your spreadsheet has at least 2 sheet tabs. The script writes to the second one.

---

## File Structure

```
course-finder/
├── apps-script-code.js       # Copy this to Google Apps Script
├── course-finder-lib.js      # CourseFinder API client
├── course-finder-test.js     # Main script
├── google-sheets-service.js  # Google Sheets connector (add your URL here!)
├── package.json              # Project dependencies
└── SETUP.md                  # This file
```
