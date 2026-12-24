/**
 * Serverless Backend for Bar Event Registration System
 * Platform: Google Apps Script (bound to Google Sheets)
 *
 * Expected Spreadsheet Structure:
 * 1. "הגדרות" (Settings): Key-value pairs in Columns A & B
 *    (title, description, date, time, location, whatsappLink, instagramLink)
 * 2. "נרשמים" (Registrations): Attendee log table
 *    (Timestamp, Event Name, Full Name, Phone, Guests, Notes, WhatsApp Consent)
 */

const SETTINGS_SHEET_NAME = "הגדרות";
const REGISTRATIONS_SHEET_NAME = "נרשמים";

/**
 * Handles GET requests from the frontend.
 * Reads key-value pairs from the Settings sheet and returns them as JSON
 * so the webpage updates dynamically whenever the sheet is edited.
 */
function doGet() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTINGS_SHEET_NAME);
    const rows = sheet.getDataRange().getValues();
    const settings = {};

    rows.forEach(([key, value]) => {
      const cleanKey = String(key).trim();
      if (cleanKey) {
        settings[cleanKey] = value;
      }
    });

    return createJsonResponse(settings);
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.message });
  }
}

/**
 * Handles POST requests from the registration form.
 * Parses the JSON payload, attaches the active event title from Settings,
 * and appends a new attendee row to the Registrations sheet.
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const regSheet = ss.getSheetByName(REGISTRATIONS_SHEET_NAME);
    const settingsSheet = ss.getSheetByName(SETTINGS_SHEET_NAME);

    const data = JSON.parse(e.postData.contents);
    const eventTitle = getSettingValue(settingsSheet, "title");

    regSheet.appendRow([
      new Date().toLocaleString("he-IL"),
      eventTitle,
      data.fullName || "",
      "'" + (data.phone || ""), // Leading apostrophe preserves leading zeros in phone numbers
      data.guests || 1,
      data.notes || "",
      data.whatsappConsent || "לא אושר"
    ]);

    return createJsonResponse({ status: "ok" });
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.message });
  }
}

/**
 * Looks up a specific key in Column A of the Settings sheet and returns
 * its corresponding value from Column B (resilient to row shifts or headers).
 */
function getSettingValue(sheet, targetKey) {
  const rows = sheet.getDataRange().getValues();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === targetKey) {
      return rows[i][1];
    }
  }
  return "";
}

/**
 * Utility helper to format outputs as JSON responses.
 */
function createJsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
