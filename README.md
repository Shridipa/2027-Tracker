# Year in Motion

**A little progress. A life in motion.** A responsive, gentle personal-growth dashboard built with vanilla HTML, CSS and JavaScript.

## Features

- Responsive dashboard with Home, Goals, Habits, Journal and Insights.
- A visual goal garden: goals become seedlings, homes and castles as progress grows.
- Create, edit and delete goals; track progress with small increments and milestone feedback.
- Daily habits with one-tap completion and a 28-day activity calendar.
- Daily journal with mood, a small win and tomorrow's intention.
- Progress overview and rotating reflection prompts.
- Export personal data as a JSON backup.
- Reduced-motion support, keyboard focus states and local mascot artwork.

## Run locally

No build step or package installation is required. Open `index.html`, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Data and privacy

The app stores goals, habits, habit logs and journal entries in this browser's `localStorage`. Use **Export my data** to save a JSON backup. Clearing browser data or switching devices does not sync or restore data automatically.

## Current scope

This is a complete static front-end MVP, not yet a cloud-connected multi-user product. Supabase authentication/database sync, server-side AI reflections, friend challenges, photo memories, and production monitoring still require backend configuration and implementation. No journal data is sent to an AI provider by this version.

## Tech

- HTML5
- CSS3 (responsive layout, motion and reduced-motion handling)
- Vanilla JavaScript
- Browser localStorage
