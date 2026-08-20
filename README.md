# State Lab

A small React app demonstrating the `useState` hook through a counter, a light/dark theme toggle, and a sign-in/sign-out flow.

## Folder structure

```
state-lab-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Run it locally

1. Open the `state-lab-app` folder in VS Code.
2. Open a terminal and install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm start
   ```
4. It will open automatically at http://localhost:3000

## What's inside

- **Counter** — `useState` holds a number, updated by increment, decrement, and reset buttons.
- **Theme toggle** — `useState` holds `"light"` or `"dark"`; the value is set as a `data-theme` attribute on the root div, and `App.css` swaps CSS variables based on it.
- **Sign in / Sign out** — a boolean `isSignedIn` state conditionally renders either the sign-in form or the welcome screen.
