# GTM4Health – Nurse Call System Website

## 1. Project Overview

The Nurse Call System is a web-based demonstration application designed to provide a centralized dashboard for monitoring patient assistance requests in a hospital environment.

The application simulates the interaction between patients and nursing staff by allowing users to create patient calls, submit medication requests, acknowledge requests, and mark them as completed.

The website provides a simple interface for managing ward and bed information and viewing the history of activities.

**Note:** This version is a frontend-only simulation. It does not require or communicate with physical hardware such as ESP32 boards, sensors, or nurse call buttons.

## 2. Project Objectives

- Provide a centralized dashboard for patient assistance requests.
- Simulate patient calls and medication requests.
- Allow nursing staff to acknowledge and complete requests.
- Manage ward and bed information.
- Maintain an activity history of system operations.
- Provide a browser-based interface accessible through a public URL.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface and managing application state |
| Vite | Development server and production build tool |
| JavaScript | Application functionality and event handling |
| HTML | Webpage structure |
| CSS | Styling and responsive layout |
| Browser localStorage | Storing demonstration data |
| GitHub | Source code management |
| Vercel | Website hosting and deployment |

## 4. Website Modules

### 4.1 Dashboard

The Dashboard provides an overview of patient requests and their current status.

Main functionalities:
- Displays registered beds.
- Shows active patient requests.
- Displays requests awaiting acknowledgement.
- Shows acknowledged requests.
- Provides options to simulate patient calls.
- Provides options to create medication requests.
- Allows requests to be acknowledged and completed.

### 4.2 Bed Configuration

This module manages sample ward and bed information.

Main functionalities:
- Add a new bed.
- Select or assign a ward.
- Enter a bed ID.
- Enter a patient display name.
- View registered beds.
- Remove existing bed entries.

### 4.3 Event Logs

The Event Logs module maintains a history of actions performed within the demonstration application.

Examples of recorded events:
- Patient call creation.
- Medication request creation.
- Request acknowledgement.
- Request completion.
- Bed registration.
- Bed removal.

The event history can also be exported as a CSV file.

## 5. System Working Principle

The application follows a simple request-management workflow.

### Step 1: Patient Call Creation

A simulated patient assistance request is created by selecting the patient bed and ward.

The request appears on the Dashboard with the status:

`CALL`

### Step 2: Nurse Acknowledgement

The user clicks the Acknowledge button to accept the request.

The request status changes to:

`ACKNOWLEDGED`

### Step 3: Request Completion

After the simulated assistance is provided, the user selects Mark Completed.

The request status changes to:

`COMPLETED`

The completed request is removed from the active request board, and the action is recorded in the Event Logs.

### Medication Request Workflow

Users can also create medication requests for specific beds.

The request is displayed with the status:

`MEDICATION`

The request can then be acknowledged through the same request-management workflow.

## 6. Application Architecture

The website uses a frontend-based architecture.

**Working flow:**

User Interaction → React Application → State Update → Browser localStorage → Dashboard Update

### React Application – `src/main.jsx`

- Handles website navigation.
- Manages patient request creation.
- Handles acknowledgement and completion.
- Manages bed configuration.
- Maintains event history.
- Handles CSV export.

### Styling – `src/style.css`

- Defines the website layout.
- Styles dashboard cards and buttons.
- Controls tables and visual elements.
- Supports responsive presentation.

### Browser localStorage

The application uses browser localStorage to retain demonstration data.

It stores relevant sample patient and event-log information so that the data remains available after refreshing the same browser.

### Vite

Vite provides the local development environment and generates the production build of the website.

## 7. Running the Project Locally

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### Installation

Clone the repository:

```bash
git clone https://github.com/USERNAME/nurse-call-system-website.git
```

Navigate to the project directory:

```bash
cd nurse-call-system-website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Production Build

To generate the production build:

```bash
npm run build
```

The generated production files are stored in the `dist` directory.

## 8. Deployment Using Vercel

The website can be deployed using Vercel.

Deployment procedure:

1. Upload the project source code to GitHub.
2. Sign in to Vercel using GitHub.
3. Import the Nurse Call System repository.
4. Select Vite as the framework preset.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Click Deploy.

After successful deployment, Vercel provides a public URL through which the website can be accessed.

## 9. Project Limitations

This version is developed for demonstration purposes.

- No physical ESP32 hardware is connected.
- No real patient call buttons or sensors are used.
- No actual alerts are transmitted to nursing staff.
- No backend server or shared database is included.
- Demonstration data is stored locally in each visitor's browser.
- Data is not synchronized between different users or devices.
- No production-grade authentication or access control is implemented.

**Important:** This application is not intended for real hospital operations. Do not enter actual patient or clinical information.

## 10. Future Enhancements

Potential improvements include:

- Integration with ESP32-based nurse call devices.
- Real-time communication between hardware and the dashboard.
- Backend API development.
- Centralized database integration.
- Secure user authentication and role-based access.
- Real-time nurse notifications.
- Improved reporting and analytics.

## 11. Conclusion

The Nurse Call System website demonstrates how a digital dashboard can be used to manage simulated patient assistance and medication requests in a hospital environment.

The application provides request management, bed configuration, activity logging, and CSV export through a simple web interface.

The frontend-only implementation provides a foundation for future development and hardware integration.

---

**Project:** Nurse Call System Website  
**Organization:** GTM4Health  
**Frontend:** React.js and Vite  
**Deployment Platform:** Vercel  
**Project Type:** Browser-based software demonstration
