# SkillConnect – Freelancer Booking Portal

## Project Overview

SkillConnect is a web-based freelancer booking portal that connects customers with freelancers offering different services.

Freelancers can create and manage their services, while customers can explore available services, search for services, and submit booking requests.

The application provides separate dashboards for customers and freelancers.

## Features

### 1. User Authentication
- User registration and login.
- Two user roles: Customer and Freelancer.
- Role-based dashboard redirection.
- Simulated authentication using browser localStorage.

### 2. Freelancer Features
- Add new services.
- View created services.
- Edit existing services.
- Delete services.
- View customer booking requests.
- Accept or reject booking requests.

### 3. Customer Features
- Browse available freelancer services.
- Search services by title or category.
- Book services.
- View booking history.
- Cancel pending bookings.
- Track booking status.

### 4. Data Persistence
- Uses browser localStorage to store user information, services, and bookings.
- Application data remains available after refreshing the page in the same browser and origin.

## Technologies Used

- HTML5 – Structure of the application.
- CSS3 – Styling and responsive layouts.
- JavaScript – Application logic and interactive functionality.
- Browser localStorage – Persistent storage.
- GitHub – Source code management.
- GitHub Pages – Live deployment.

## System Architecture

The application follows a simple client-side architecture.

```mermaid
flowchart TD
    A[User] --> B[SkillConnect Web Application]
    B --> C[HTML Pages]
    B --> D[CSS Styling]
    B --> E[JavaScript Logic]
    E --> F[Authentication]
    E --> G[Service Management]
    E --> H[Booking Management]
    F --> I[(Browser localStorage)]
    G --> I
    H --> I
    F --> J[Customer Dashboard]
    F --> K[Freelancer Dashboard]
```

## Project Structure

```text
skillconnect-freelancer-portal/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── services.js
│   ├── dashboard.js
│   ├── customer.js
│   ├── customer-bookings.js
│   └── freelancer-bookings.js
│
├── pages/
│   ├── register.html
│   ├── login.html
│   ├── freelancer-dashboard.html
│   ├── customer-dashboard.html
│   └── add-service.html
│
└── README.md
```

## How to Run the Project

### Option 1: Live Website

Visit the deployed application:

https://shruthiabhilash.github.io/skillconnect-freelancer-portal/

### Option 2: Run Locally

1. Clone the repository:

```bash
git clone https://github.com/shruthiabhilash/skillconnect-freelancer-portal.git
```

2. Open the downloaded project folder.

3. Open `index.html` in a web browser.

4. Register as a Customer or Freelancer.

5. Log in to explore the available features.

## Application Workflow

1. A user registers as either a Customer or Freelancer.
2. The user logs in and is redirected to the appropriate dashboard.
3. Freelancers add and manage their services.
4. Customers browse and search for available services.
5. Customers submit booking requests.
6. Freelancers accept or reject booking requests.
7. Customers view booking status and cancel pending bookings.

## Important Implementation Notes

This project is a client-side prototype demonstrating simulated authentication and application functionality.

- Data is stored in browser localStorage and is not synchronized between different browsers or devices.
- Authentication is simulated and is not suitable for production security.
- Passwords are stored in browser localStorage in this prototype.
- A production version would require secure server-side authentication, database storage, and appropriate security measures.

## Live Deployment

**GitHub Repository:**  
https://github.com/shruthiabhilash/skillconnect-freelancer-portal

**Live Website:**  
https://shruthiabhilash.github.io/skillconnect-freelancer-portal/

## Conclusion

SkillConnect demonstrates the development of an interactive freelancer booking portal using HTML, CSS, and JavaScript. It implements simulated authentication, service management, booking workflows, and persistent browser storage, and is deployed using GitHub Pages.
