# Device Loan Ledger

Vanilla JavaScript IT asset tracking and overdue audit engine with a mobile-friendly UI and dark mode toggle.

**Live Demo:** https://shayanali25.github.io/Device-Loan-Ledger/

## Features
- **Checkout & Check-In State Management:** Validates asset tags and prevents checking out a device that is already checked out, while resetting borrower and due-date fields on check-in.
- **Immutable-Style Updates:** Clones ledger state via JSON serialization/deserialization so updates do not mutate the prior state object in place.
- **Overdue Audit & Sorting:** Normalizes `MM/DD/YYYY` dates into numeric `YYYYMMDD` values to filter overdue loans as of a selected date and sort them chronologically.
- **Responsive UI & Theme Toggle:** Mobile-first interface with light/dark theme switching saved in `localStorage`.

## Files
- `ledger.js` - Core ledger data, state transitions, date helper, and overdue sorting logic.
- `app.js` - DOM rendering, form/button handlers, and theme persistence.
- `index.html` - Page structure and mobile viewport layout.
- `styles.css` - Responsive styling, status badges, and theme variables.
