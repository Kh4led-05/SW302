# Fitness Workout

A fitness planning web app where users register, log in, build weekly workout routines, browse an exercise library and manage their profile and preferences. Built for SW302.

Team: Ali, Kareem, Saif and Khaled
Repository: https://github.com/Kh4led-05/SW302.git

## Demo login

| Email | Password |
| --- | --- |
| test@fitplan.com | test1234 |

You can also create your own account on the Register page.

## Tech stack

- React 19 with Vite
- React Router 7
- Tailwind CSS 3
- json-server as the mock REST API (`backend/db.json`)
- Context API for global state (authentication and toasts)

## Getting started

Requirements: Node.js 18 or newer.

1. Install the dependencies:

```
cd frontend
npm install
```

2. Start the mock API in one terminal. It runs on http://localhost:3001 with a 600 ms delay so loading states are visible:

```
npm run api
```

3. Start the app in a second terminal:

```
npm run dev
```

4. Open the address that Vite prints, usually http://localhost:5173.

Other scripts:

```
npm run build
npm run lint
npm run preview
```

## Resetting the data

The API reads and writes `backend/db.json`. Accounts and routines you create while testing are saved there. To restore the original data, stop the API and run:

```
git checkout backend/db.json
```

## API

Base URL: http://localhost:3001

| Resource | Endpoints | Used for |
| --- | --- | --- |
| `/users` | GET, POST, PATCH | Register, login lookup, profile, settings |
| `/routines` | GET, POST, PUT, DELETE | Routine form |
| `/exercises` | GET | Exercise library |
| `/workouts` | GET, POST, PUT, DELETE | Dashboard workouts |

All requests go through `src/services/api.js`. Pages never call `fetch` directly.

Note: passwords are stored in plain text because this is a mock backend for coursework. A real backend would hash them.

## Features

- Authentication: register with name, email, password, goal, height and weight; log in and out; the session is kept across refreshes.
- Protected routes: