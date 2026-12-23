# ApplyNest – Job Application Tracker

ApplyNest is a MERN-stack web application designed to help users organise, manage, and track their job applications in one place.

The application provides a centralised dashboard to monitor application progress, maintain job-related information, and manage application records through a simple interface.

## Features

- **Dashboard Overview:** Displays the total number of applications and status-wise counts.
- **Add Applications:** Record company name, job role, location, salary, application date, status, job URL, and notes.
- **View Applications:** Display saved job applications in a structured table.
- **Edit Applications:** Update existing application details.
- **Delete Applications:** Remove application records.
- **Search:** Search applications by company name or job role.
- **Status Filtering:** Filter applications based on their current status.
- **Status Indicators:** Visually distinguish application statuses using coloured badges.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | CSS |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Middleware | CORS, dotenv |
| Version Control | Git, GitHub |

## Project Structure

```text
ApplyNest/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## System Architecture

ApplyNest follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express handles incoming API requests through application routes.
4. Mongoose interacts with MongoDB to perform database operations.
5. The backend returns responses to the frontend.
6. React updates the interface based on the returned data.

## Database Schema

**Database:** `applyNestDB`

**Collection:** `applications`

| Field | Data Type | Description |
|---|---|---|
| company | String | Company name (required) |
| role | String | Job role (required) |
| location | String | Job location |
| salary | String | Salary information |
| dateApplied | Date | Application date |
| status | String | Applied, Interview, Selected, or Rejected |
| jobUrl | String | Job posting URL |
| notes | String | Additional notes |

The application status defaults to `Applied`, and the application date defaults to the current date.

## API Endpoints

Base URL: `http://localhost:5001/api`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Retrieve all applications |
| POST | `/applications` | Add a new application |
| PUT | `/applications/:id` | Update an existing application |
| DELETE | `/applications/:id` | Delete an application |

### Example POST Request

```json
{
  "company": "Google",
  "role": "Software Engineer",
  "location": "Bengaluru",
  "salary": "8 LPA",
  "status": "Applied",
  "jobUrl": "https://example.com/job",
  "notes": "Application submitted"
}
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nidhikadival/ApplyNest.git
cd ApplyNest
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/applyNestDB
```

Start the backend:

```bash
node server.js
```

The backend runs at `http://localhost:5001`.

### 3. Configure the frontend

Open a new terminal:

```bash
cd ApplyNest/client
npm install
npm run dev
```

The frontend development server runs at the URL displayed by Vite, normally `http://localhost:5173`.

Ensure MongoDB is running before using the application.

## Testing and Validation

The following checks have been performed:

- Frontend production build using `npm run build`.
- Frontend lint check using `npm run lint`.
- Backend JavaScript syntax checks using `node --check`.
- Backend dependency audit using `npm audit`.
- API and database operations tested during development.
- Frontend CRUD functionality verified.

**Validation results:**
- Production build: Successful.
- Lint: 0 warnings and 0 errors.
- Backend syntax checks: Passed.
- Backend dependency audit: 0 reported vulnerabilities.

## CodeZero Usage

CodeZero, Frigga Cloud's AI-powered VS Code extension, was used during the development of ApplyNest to assist with code understanding, code reviews, refactoring, and accessibility improvements.

The following five development activities were performed:

### 1. Frontend UI/UX Review

**Files reviewed:** `client/src/App.css` and `client/src/index.css`

**How CodeZero helped:** Identified inconsistent styling, duplicate CSS rules, responsive design concerns, and potential accessibility improvements.

**Independent verification:** Reviewed the suggested findings against the existing CSS implementation and checked the relevant frontend components.

**Outcome:** Identified areas for improving styling consistency, responsiveness, and accessibility. This activity was used as a code review; no changes were directly attributed to CodeZero.

### 2. Backend Code Review

**Files reviewed:** `server/routes/applicationRoutes.js` and `server/models/Application.js`

**How CodeZero helped:** Reviewed CRUD API operations, Mongoose schema design, input validation, HTTP status codes, and error handling.

**Independent verification:** Checked the existing routes, schema, API responses, and database operations.

**Outcome:** Confirmed the existing CRUD implementation and identified potential improvements for future development. No direct implementation changes were made as part of this review.

### 3. React Frontend and API Review

**Files reviewed:** `client/src/App.jsx` and `client/src/services/api.js`

**How CodeZero helped:** Reviewed React state management, Axios integration, CRUD functionality, search and filtering logic, and accessibility.

**Independent verification:** Compared the review suggestions with the existing implementation and tested the main application workflows.

**Outcome:** Identified opportunities for reducing repeated code and improving accessibility. The findings informed the subsequent implementation activities.

### 4. Form Initialization Refactoring

**File modified:** `client/src/App.jsx`

**How CodeZero helped:** Suggested extracting repeated blank form initialization objects into a reusable `createInitialFormData()` function.

**Independent verification:** Compared the original and updated code, checked that all form fields and default values were preserved, and tested adding and editing applications.

**Outcome:** Replaced three repeated form initialization objects with a reusable function. Form initialization and reset behaviour continued to work correctly.

### 5. Modal Accessibility Improvement

**File modified:** `client/src/App.jsx`

**How CodeZero helped:** Suggested adding an accessible label to the modal close button.

**Independent verification:** Compared the code before and after the change and verified that the existing close-button functionality remained unchanged.

**Outcome:** Added `aria-label="Close application form"` to the close button to provide a descriptive label for screen-reader users.

### Independent Verification and Final Validation

CodeZero suggestions were reviewed before implementation rather than accepted without verification. The implementation changes were checked using code comparisons and application testing.

Following the changes:
- The frontend production build completed successfully.
- The existing CRUD functionality was tested.
- The application continued to work as expected.

## Screenshots

### Dashboard
![ApplyNest Dashboard](screenshots/dashboard.png)

### Applications Page
![ApplyNest Applications](screenshots/applications.png)

### Add Application Form
![ApplyNest Add Application](screenshots/add-application.png)

### Edit Application Form
![ApplyNest Edit Application](screenshots/edit-application.png)

## Known Limitations

- User authentication and individual user accounts are not currently implemented.
- The application currently uses a locally running MongoDB database.
- Testing has been performed manually; no automated test suite is currently included.
- The application has not yet been deployed to a cloud hosting platform.

## Future Improvements

- User authentication and individual user accounts.
- Application reminders and follow-up notifications.
- Data visualisation and application analytics.
- Export application records.

## Author
Nidhi Girish Kadival
Developed as a MERN-stack internship assessment project.

---

**ApplyNest – Keep your job search organised.**