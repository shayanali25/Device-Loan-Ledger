# Device Loan Ledger

A lightweight, browser-based IT asset-loan and overdue-audit tracker built with vanilla JavaScript, HTML5, and CSS3.

**Live Demo:** https://shayanali25.github.io/Device-Loan-Ledger/

## Overview & Utility
Small IT teams, labs, and office admins often track loaned laptops, test devices, and peripherals in ad-hoc spreadsheets—where entries get overwritten, devices get double-booked, and text-formatted dates make overdue checks error-prone.

**Device Loan Ledger** models a structured equipment-lending workflow with built-in state guardrails:
- Prevents checking out hardware that is already assigned or referencing invalid asset tags.
- Clears borrower and due-date metadata cleanly upon check-in.
- Flags and sorts overdue equipment chronologically as of any selected audit date.
- Separates core ledger/audit logic (`ledger.js`) from DOM rendering and UI state (`app.js`).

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
