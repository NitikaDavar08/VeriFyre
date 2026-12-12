
VeriFyre is an AI-powered digital safety shield that detects phishing websites, identifies UPI/SMS fraud, and verifies news claims using machine learning, threat intelligence, and Gemini AI, with multilingual support.




# VeriFyre – Fraud & Truth Shield

**A Chrome Extension for Website Phishing Detection, UPI Fraud Detection and AI-Assisted News Verification**

VeriFyre is a browser-based security and information verification project developed to help users identify potentially fraudulent websites, suspicious payment messages and misleading online information.

The project combines a Chrome Extension with a separately deployed backend. It brings multiple verification features together in one interface so that users can assess suspicious digital content before taking action.

---

## Project Overview

In today's digital environment, people regularly encounter suspicious website links, fraudulent payment messages and misleading information online. Identifying these threats can be difficult, especially when scammers use urgency, impersonation and convincing messages.

VeriFyre aims to address this problem through three main functionalities:

1. URL Phishing Detection
2. UPI Fraud Detection
3. AI-Assisted News and Screenshot Verification

The Chrome Extension acts as the user interface, while the backend processes submitted information and returns the analysis results.

---

## Key Features

### 1. URL Phishing Detection

- Analyses submitted website URLs.
- Extracts URL-based characteristics for machine-learning analysis.
- Uses threat-intelligence sources such as URLhaus and Phishing.Database.
- Identifies known threats when a matching threat-intelligence record is available.
- Displays the scanning result through the Chrome Extension.

### 2. UPI Fraud Detection

- Analyses suspicious SMS and payment-related messages.
- Uses a machine-learning model for fraud-risk assessment.
- Includes additional rule-based checks for suspicious credential requests.
- Detects selected patterns involving OTPs, UPI PINs, passwords, security codes and bank details.
- Identifies account-suspension messages that attempt to obtain sensitive information.
- Displays a fraud warning when a suspicious pattern is detected.

### 3. AI-Assisted News Verification

- Accepts written news claims.
- Supports screenshot-based analysis.
- Uses the configured Google Gemini service for AI-assisted assessment.
- Returns an analysis to help users examine potentially misleading information.

---

## Technology Stack

| Component | Technology |
|---|---|
| Browser Extension | Chrome Extension Manifest V3 |
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Machine Learning | scikit-learn-compatible models |
| Model Loading | Joblib |
| Data Processing | Pandas |
| Threat Intelligence | URLhaus, Phishing.Database |
| AI Integration | Google Gemini API |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

---

## System Architecture

VeriFyre follows a client-server architecture.

The Chrome Extension collects user input and communicates with the backend through API requests. The backend processes the request using the relevant detection module and returns a structured response.

### High-Level Workflow

```text
             USER
               |
               v
       CHROME EXTENSION
               |
               v
        FASTAPI BACKEND
               |
       +-------+-------+
       |       |       |
       v       v       v
      URL     UPI     NEWS
     SCAN    SCAN   ANALYSIS
       |       |       |
       v       v       v
    URL ML   UPI ML  GEMINI AI
       |       |
       v       v
   Threat   Rule-Based
Intelligence Safety Check
       |       |
       +---+---+
           |
           v
      SCAN RESULT
           |
           v
    CHROME EXTENSION
```

**Note:** The backend source code and trained model files are maintained in a separate private repository and are not included in this public repository.

---

## Repository Structure

```text
VeriFyre/
│
├── README.md
│
├── extension/
│   ├── background.js
│   ├── content.js
│   ├── logo.png
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js
│   └── theme.css
│
└── docs/
    ├── architecture.png
    ├── project-report.pdf
    └── screenshots/
```

The public repository contains the Chrome Extension source code and project documentation.

The backend implementation, model files, API credentials and private configuration are intentionally kept private.

---

## Installation and Setup

### Running the Chrome Extension Locally

1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to:

   `chrome://extensions`

4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the `extension` folder from the downloaded repository.
7. The VeriFyre extension should now appear in your Chrome extensions list.

### Backend Requirement

The extension communicates with a separately deployed FastAPI backend.

The backend must be running and properly configured for the scanning functionalities to work.

The backend source code and deployment configuration are not included in this public repository.

---

## Backend API Endpoints

The deployed backend provides the following API endpoints:

| Method | Endpoint | Function |
|---|---|---|
| GET | `/health` | Checks backend service status |
| POST | `/check-url` | Analyses submitted website URLs |
| POST | `/check-upi` | Analyses suspicious UPI messages |
| POST | `/verify-news` | Analyses news claims and screenshots |

---

## Testing and Observed Results

During testing, VeriFyre was evaluated using suspicious payment-related messages and backend API requests.

One test involved an account-suspension message requesting UPI details and a security code.

The backend returned:

- Fraud classification: True
- Risk score: 99
- Model risk score: 18
- Model prediction: Not flagged
- Rule-based detection: Triggered
- Detection rule: `account_suspension_credential_harvesting`

The Chrome Extension successfully displayed the corresponding fraud warning.

This test demonstrated how an additional rule-based safety check can identify a suspicious message that the machine-learning model alone did not flag.

The result represents an observed test case, not an overall model accuracy measurement.

---

## Limitations

- Machine-learning models may not identify every new or modified fraud pattern.
- Threat-intelligence databases may not contain newly created malicious websites.
- A website not listed in a threat database is not necessarily safe.
- Rule-based checks cover selected suspicious patterns and may produce false positives or miss unfamiliar wording.
- AI-assisted news analysis may contain inaccuracies.
- Internet connectivity and external service availability affect certain functionalities.
- Risk scores should not automatically be interpreted as calibrated probabilities of fraud.

VeriFyre is intended as an assistive screening tool and should not replace independent verification or responsible security practices.

---

## Future Enhancements

Possible future improvements include:

- Expanding fraud detection across additional regional languages.
- Improving the detection of emerging phishing techniques.
- Adding more UPI fraud patterns and testing them against larger datasets.
- Improving model evaluation and score calibration.
- Strengthening API security and abuse prevention.
- Enhancing the news verification process with transparent source references.
- Improving the user interface and accessibility of the extension.

---

## Privacy and Security

VeriFyre follows a separate public and private repository structure.

- Chrome Extension source code is publicly available.
- Backend implementation is maintained privately.
- API credentials and environment variables are not included in the public repository.
- Private configuration and internal model assets are not distributed through this repository.

Users should avoid sharing passwords, OTPs, UPI PINs or other confidential information.

---

## Project Information

**Project Name:** VeriFyre – Fraud & Truth Shield

**Project Type:** Chrome Extension and AI-Assisted Security Application

**Primary Areas:** Cybersecurity, Machine Learning, Web Development and Artificial Intelligence

**Backend Hosting:** Render

**Source Code:** Public Chrome Extension repository

**Backend Access:** Privately maintained

---

## Acknowledgement

This project brings together concepts from machine learning, web development, cybersecurity and artificial intelligence to explore practical ways of identifying potentially risky digital content.

It also provided an opportunity to work with browser extension development, API integration, backend deployment and layered fraud-detection techniques.

---

**VeriFyre – Think Before You Click. Verify Before You Trust.**

## 🌐 Explore VeriFyre

**Visit the interactive project website to explore the complete development journey, technical architecture, challenges, solutions and testing process.**

### 🚀 [Open VeriFyre Interactive Website](https://nitikadavar08.github.io/VeriFyre/)

---
