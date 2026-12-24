# Bar Event Registration System (Serverless & Zero-Maintenance)

A lightweight, mobile-first Hebrew (RTL) event registration web app built for a local bar. Designed with a **zero-maintenance handoff** in mind, the system uses **Google Sheets as a headless CMS and real-time database** via Google Apps Script—allowing non-technical business owners to update event details and track attendees without ever touching code.

## Key Features
* **Mobile-First RTL UI:** Clean, dark-themed registration form optimized for mobile users arriving from WhatsApp or Instagram links.
* **Google Sheets as a CMS:** Updating the event title, description, date, time, location, or social links in a single spreadsheet tab automatically updates the live webpage.
* **Real-Time Attendee Logging:** Form submissions (name, phone number, guest count, notes, and WhatsApp marketing consent) are appended directly to a structured Google Sheet.
* **Post-Registration Funnel:** Upon submission, attendees are shown a confirmation screen with direct CTAs to join the bar's WhatsApp events group and follow on Instagram.
* **Zero Hosting Cost:** Deployed as a static site on Netlify with a serverless Google Apps Script backend.

## Architecture & Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
* **Backend (Serverless):** Google Apps Script (`doGet` for fetching event config, `doPost` for logging registrations)
* **Database & CMS:** Google Sheets (2 tabs: `הגדרות` for settings, `נרשמים` for attendees)
* **Hosting:** Netlify

## Setup & Deployment

### 1. Google Sheets Setup
Create a new Google Sheet with two tabs:
1. **`הגדרות` (Settings):** Populate Column A with keys (`title`, `description`, `date`, `time`, `location`, `whatsappLink`, `instagramLink`) and Column B with the corresponding values. *(Tip: Protect Column A so only Column B is editable by the business owner).*
2. **`נרשמים` (Registrations):** Add headers in Row 1: `תאריך הרשמה`, `שם האירוע`, `שם מלא`, `טלפון`, `כמות משתתפים`, `הערות`, `אישור ווטסאפ`.

### 2. Google Apps Script Backend
1. In the Google Sheet, go to **Extensions → Apps Script**.
2. Paste the `Code.gs` script (handling `doGet` and `doPost`).
3. Click **Deploy → New deployment → Web app**.
4. Set **Execute as:** `Me` and **Who has access:** `Anyone`.
5. Copy the generated Web App URL.

### 3. Frontend Configuration
1. Open `index.html` and replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL` with your deployed Web App URL.
2. Add your venue banner image as `event-banner.jpeg` in the same directory.
3. Deploy the folder to **Netlify** (or GitHub Pages).
