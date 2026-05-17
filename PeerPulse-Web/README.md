# PeerPulse - Anonymous Peer Feedback Platform

A modern web application for students to give and receive anonymous peer feedback within project groups.

## Features

- **Dashboard** - Overview of groups, pending feedback, submitted feedback, and average ratings
- **Group Management** - Create groups, join with codes, and view members
- **Anonymous Feedback** - Rate teammates on teamwork, communication, and responsibility
- **Feedback Summary** - View aggregated ratings, strengths, areas to improve, and comments

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- Bootstrap 5
- Bootstrap Icons
- LocalStorage for data persistence

## Project Structure

```
PeerPulse-Web/
├── index.html
├── README.md
├── assets/
│   └── images/
├── data/
│   ├── users.js
│   ├── groups.js
│   └── feedback.js
├── js/
│   ├── app.js
│   ├── dashboard.js
│   ├── groups.js
│   ├── feedback.js
│   ├── summary.js
│   ├── storage.js
│   └── utils.js
└── css/
    ├── variables.css
    ├── layout.css
    ├── components.css
    ├── dashboard.css
    ├── groups.css
    ├── feedback.css
    ├── summary.css
    └── responsive.css
```

## Getting Started

1. Clone or download the project
2. Open `index.html` in a modern web browser
3. No build tools or server required

## Mock Data

The app comes pre-loaded with:
- 8 mock students
- 3 project groups
- 15 feedback entries

Current user is **Alex Johnson (STU001)**.

## Design

- Purple gradient theme (#6C63FF primary)
- Modern SaaS dashboard layout
- Responsive design (desktop, tablet, mobile)
- Smooth animations and transitions
- Inter font family

## License

MIT
