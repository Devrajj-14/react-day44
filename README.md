# Employee Payroll App

## Problem Statement
Build a browser-based Employee Payroll application using HTML, CSS, and JavaScript that allows HR to add, store, and manage employee payroll records with form validation and local persistence.

## Use Cases
- **UC1** – Employee Payroll Class with New Attributes
- **UC2** – On Document Load Set Event Listeners
- **UC3** – On Save Create Employee Payroll Object
- **UC4** – Save Employee Payroll Object to Local Storage
- **UC5** – Reset Employee Payroll Form

## Folder Structure
```
Employee-Payroll-App/
│── README.md
│── index.html
│── css/
│   └── style.css
│── js/
│   ├── EmployeePayroll.js
│   └── app.js
│── assets/
│   └── profile-images/
```

## How to Run
1. Clone the repository: `git clone https://github.com/Devrajj-14/Employee-Payroll-App.git`
2. Open `index.html` in any modern browser.
3. No build tools or server required.

## Local Storage vs sessionStorage vs Cookies

| Feature         | localStorage          | sessionStorage        | Cookies                        |
|-----------------|-----------------------|-----------------------|--------------------------------|
| Persistence     | Until manually cleared | Tab/session only      | Until expiry date              |
| Capacity        | ~5–10 MB              | ~5 MB                 | ~4 KB                          |
| Accessible from | Same origin           | Same tab/origin       | Same origin (or set domain)    |
| Sent to server  | No                    | No                    | Yes (with every HTTP request)  |
| Use case        | Long-term client data | Temporary session data| Auth tokens, tracking          |

This app uses **localStorage** so employee records persist across browser refreshes and sessions.

## Branch Structure
```
main        → README.md only
develop     → Full working application
feature/UC1-employee-payroll-class
feature/UC2-document-load-event-listeners
feature/UC3-create-employee-payroll-object
feature/UC4-save-to-local-storage
feature/UC5-reset-form
```

## Git Commit Convention
```
[Devraj]: <short description of change>
```
