SW302

SW302-Project Repo: https://github.com/Kh4led-05/SW302.git

https://www.figma.com/design/hJlWjAXxfLAffLfpw9H7e6/Navbar-Footer?node-id=11-39&t=RufqtW1vG0NJqRBV-1

SETUP (once)

git clone https://github.com/Kh4led-05/SW302.git
cd SW302/frontend
npm install (if it says scripts are disabled, run: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned)
Install the "Tailwind CSS IntelliSense" extension in VS Code
git checkout -b yourname (ali, kareem, or saif)

OUR PAGES (all in frontend/pages/, one responsive file each) Ali: home.html, dashboard.html Kareem: exercises.html, exercise-detail.html Saif: routine-form.html, settings.html Khaled: profile.html, login.html, register.html

FOR EACH PAGE

Copy frontend/components/page-template.html into frontend/pages/ and rename it
Change "Page Name" in the <title> and <h1>
Build inside <main> only. Do NOT edit the navbar or footer
npm run build (inside frontend), then open the file in the browser
Check mobile and desktop widths
git add . / git commit -m "clear message" / git push -u origin yourname
When a page is ready, open a Pull Request into phase4

## Exercise Library and Exercise Detail (Kareem)

### Features
- Exercise Library page with search, filters (muscle group, equipment, difficulty), sorting, and pagination (6 per page)
- Add, edit, and delete exercises through a validated form modal, with a delete confirmation
- Exercise Detail page at /exercises/:id with target muscles, instructions, safety tips, and an Add to Custom Routine modal (sets, reps, rest)
- Exercises are loaded and saved through the mock API in `frontend/src/services/api.js`

### Components and files
- pages/exercises.jsx and pages/exercise-detail.jsx
- components/ExerciseCard.jsx (props: id, name, muscle, equipment, difficulty, image, onEdit, onDelete)
- components/LibraryExerciseModal.jsx (add and edit form)
- Shared components reused: Modal, Button, TextField, SelectField
- utils/validateLibraryExercise.js and utils/validateExercise.js
- data/exerciseOptions.js (filter options and defaults)
- components/Spinner.jsx and components/ErrorMessage.jsx (loading and retry states)

### Setup

    cd frontend
    npm install
    npm run api

In a second terminal:

    cd frontend
    npm run dev

Then open http://localhost:5173/exercises
