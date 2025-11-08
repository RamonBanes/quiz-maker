# Quiz Maker

A simple React web app for creating and taking quizzes.
It connects to a Node.js + SQLite backend and focuses on clarity, maintainability, and correctness.

---

## Overview

Quiz Maker allows users to:
- Create a quiz with multiple question types (Multiple Choice and Short Answer).
- Take a quiz, answer questions, and view a detailed result summary.

The project focuses on clean, maintainable React code and a consistent user experience.

---

## Tech Stack

**Frontend**
- React (Vite setup)
- React Router DOM
- TanStack Query v5
- Axios
- Tailwind CSS

**Backend**
- Node.js + Express (provided)
- SQLite (local DB)
- Better-SQLite3 for database operations

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/quiz-maker.git
   cd quiz-maker
   ```

2. **Install dependencies for both frontend and backend**
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. **Create a `.env` file in the frontend folder**
   ```bash
   VITE_API_URL=http://localhost:4000
   VITE_AUTH_TOKEN=dev-token
   ```

4. **Start both servers**

   **Backend:**
   ```bash
   cd backend
   npm start
   ```
   You should see:  
   `Quiz Maker API listening on http://localhost:4000`

   **Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   Visit [http://localhost:5173](http://localhost:5173)

---

## Running the App

### Creating a Quiz
Navigate to `/create`, fill in quiz details, and add at least two questions (MCQ or Short Answer).
Each question must have a prompt, valid answer, and for MCQs, at least two choices.

### Taking a Quiz
From the home page, select an available quiz to view and start it.
Once finished, users can submit and view per question results.

---

## Architecture Notes

- The frontend is structured by feature:
  - `/components` — layout and reusable UI elements
  - `/pages` — route-specific views (QuizList, QuizView, CreateQuiz)
  - `/api` — Axios configuration for backend requests
- TanStack Query is used for clean data fetching and caching.
- Local state (via React hooks) manages quiz creation and answering flow.
- Axios includes Authorization headers for all API calls (`Bearer dev-token`).

---

## Design Decisions

- Instead of manually entering a quiz ID, users can browse available quizzes and select one to start.  
  This provides a more intuitive flow while keeping the same functionality described in the requirements.
- The `code snippet` field was intentionally excluded.  
  The reasoning: the requirement listed it as *optional (display only)*, so to keep scope clear, the app focuses on question/answer clarity.
- Publishing defaults to `true` for simplicity — unpublished quizzes are treated as drafts.
- Validation ensures quizzes have at least two valid questions before saving.

---

## Validation and Error Handling

### Form-level validation:
- Title and description are required.
- At least two questions must be added.
- Each question requires a prompt and a correct answer.

### API-level handling:
- Errors are caught with `try/catch` and logged in the console.
- Graceful fallbacks (alerts and UI feedback) are shown for network or save failures.

### Loading states:
Displayed during quiz fetches, saves, and submissions.

---

## Folder Structure

```
quiz-maker/
├── backend/
│ ├── src/
│ │ ├── app.js
│ │ ├── db.js
│ │ ├── seed.js
│ │ └── server.js
│ ├── sql/
│ │ └── schema.sql
│ ├── tests/
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── api/
│ │ │ └── client.js
│ │ ├── components/
│ │ │ └── Layout.jsx
│ │ ├── pages/
│ │ │ ├── QuizList.jsx
│ │ │ ├── QuizView.jsx
│ │ │ └── CreateQuiz.jsx
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── public/
│ ├── package.json
│ ├── tailwind.config.js
│ └── vite.config.js
│
└── README.md
```

---

## Possible Improvements

If this were developed further:
- Add basic authentication for user-level quiz management.
- Implement anti-cheat signals (focus/paste tracking).
- Add pagination or filtering for quizzes.
- Improve result analytics (charts or score breakdown).
- Convert to TypeScript for stricter type safety.

---

## Notes

This project emphasizes **clarity, maintainability, and structure** over feature count.  
Every component was built with readability and aligned with the assessment’s focus on clean, understandable React code.

---