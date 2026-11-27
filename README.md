# SupportDesk — IT Support Ticket Tracker

A small front-end project for recording common IT support requests and keeping track of company equipment.

I built this project to practise the kind of day-to-day work handled by a Level 1 IT support team: logging incidents, setting priorities, updating users' requests and keeping a basic asset list.

## What it can do

- Add a support request with a requester, department, category and priority.
- Search tickets and filter them by status or priority.
- Move a ticket between Open, In progress and Resolved.
- See a simple summary of the current ticket list.
- Browse a sample equipment inventory.
- Read short first-line troubleshooting notes for common issues.
- Switch between light and dark themes.
- Keep ticket changes in the browser using `localStorage`.

## Built with

- HTML
- CSS
- JavaScript (no framework)

There is no server or database. The project runs in the browser and uses sample records.

## Run it

1. Download or clone the repository.
2. Open `index.html` in your browser.

You can also open the folder in Visual Studio Code and use the Live Server extension.

## Try it

1. Open **Tickets**.
2. Select **Log request** and add a test issue.
3. Search for the ticket you created.
4. Change its status from Open to In progress or Resolved.
5. Return to the overview and check the updated counts.
6. Open Assets and Knowledge base to view the sample records.

## Project structure

```text
supportdesk/
├── index.html
├── styles.css
├── app.js
├── README.md
└── LICENSE
```

## Notes and limitations

This is a learning project, not a production ticketing system. It does not connect to a real company network, Active Directory, Microsoft 365, Webex, an MFA provider or an endpoint-management platform. The inventory and tickets are fictional examples. Data is stored only in the current browser.

A real deployment would need authentication, permissions, server-side storage, audit logs, secure identity verification and proper SLA calculations. I have left those out rather than suggesting that a browser-only demo can safely perform them.

## Ideas to work on next

- Add ticket comments and a visible activity history.
- Add due dates and an SLA countdown.
- Store tickets in a small backend database.
- Add user and technician roles.
- Write tests for ticket creation, filtering and status changes.

## Author

Add your name and GitHub profile here.
