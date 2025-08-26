# Parking Slot Tracker (Vite + React)

A tiny, framework-free React app to manage parking slot status.
- **No CSS frameworks** (no Tailwind/Bootstrap). Pure CSS files + CSS Modules.
- **Fast, lightweight** UI and dependencies.
- **Click** a slot to toggle between **Free** and **Occupied**.
- Live availability summary.

## Project Structure
```text
src/
┣ components/
┃ ┣ Navbar.jsx
┃ ┣ ParkingSlot.jsx
┃ ┗ Summary.jsx
┣ pages/
┃ ┗ ParkingLot.jsx
┣ styles/
┃ ┣ App.css
┃ ┗ global.css
┣ App.jsx
┗ main.jsx
```

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Notes
- Change the initial slots count in `src/pages/ParkingLot.jsx` (`INITIAL_SLOTS`).
- Components use **CSS Modules** for scoped styles (e.g. `Navbar.module.css`).
- No inline styles are used.
