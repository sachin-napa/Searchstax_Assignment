1 🚀 Playwright Automation Framework – UI + API (JavaScript)

This repository contains a complete automation framework built using:
```
Playwright (JavaScript)
Page Object Model (POM)
Environment-driven configuration using .env
Parallel / Sequential execution via settings.json
API automation including file download, read/write, upload
```

2 📌 Features Included

✅ UI Automation (4 Tests)
```
Login to app
Sort products by price (low → high) & verify
Filter product by search
Add product to cart & verify checkout flow
```
🔥 API Automation (3 Tests)
```
Download a file → read content → write to a new file
Upload file using ConvertAPI (POST /upload)
Send authenticated API request using Auth Token
```

3 .
```
├── tests/
│   ├── ui/
│   │   └── login.spec.js
│   ├── api/
│   │   └── api-download-upload.spec.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│
├── data/
│   ├── downloaded.txt
│   ├── final-upload.txt
│
├── playwright.config.js
├── settings.json
├── package.json
├── .env
└── README.md
```
4 -  Install Dependencies
npm install

 - ⚙️ Setup & Configuration
1️⃣ Install Dependencies
npm install

2️⃣ Create a .env File
```
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
CONVERT_API_TOKEN=your_convertapi_token_here
```

Playwright config automatically loads these values using dotenv.

3️⃣ settings.json (Execution mode + Browser mode)
```
{
  "executionMode": "parallel",
  "runMode": "headless"
}
```
Setting	Values	Description
executionMode	parallel / serial	Run tests together or one-by-one
runMode	headless / headed	Show browser UI or run in background

5 playwright.config.js

This config:

Loads .env

Loads settings.json

Applies dynamic execution mode

Configures base URL

6 ▶️ How to Run Tests
Run ALL Tests
```
npx playwright test
```
Run Tests in Parallel
```
npx playwright test --workers=4
```

OR in settings.json:

"executionMode": "parallel"

Run Tests in Sequence
```
npx playwright test --workers=1
```

OR:

"executionMode": "serial"

Run Only UI Tests
npx playwright test tests/ui

Run Only API Tests
npx playwright test tests/api

Run in Headed Mode
```
npx playwright test --headed
```

OR in settings.json:
```
"runMode": "headed"
```
7 - 📤 Files Used in API Tests
Operation	File Path
```
Downloaded file	data/downloaded.txt
Modified file	data/final-upload.txt
```
📊 Reports

Generate HTML report:

npx playwright show-report

🎯 Additional Notes

Framework supports both UI + API within same structure.

.env variables are loaded automatically—ensure GitHub Secrets are configured in workflow.

Includes upload and download APIs using ConvertAPI.
