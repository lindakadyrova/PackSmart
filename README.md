# Web Application Development - Project & Exercises (WS25)

This repository contains the final project "PackSmart" – a packing list generator that creates customized packing lists based on destination, departure date, and trip duration – along with weekly exercises that demonstrate progressive learning throughout the Web Application Development course.

## Features

**Trip Details Form:** Input destination, departure date, and duration\
**Smart Packing List:** Automatically generated items based on destination\
**Interactive Checklist:** Check/uncheck items as you pack\
**Custom Items:** Add your own items to any list\
**Local Storage:** Save and retrieve packing lists\
**Saved Lists Page:** View and manage all saved lists


## Project Structure

```
kadyrova/
├── README.md                          # This file - Project overview
├── .gitignore
├── exercise1/
├── exercise2/
├── exercise3/
├── exercise4/
├── exercise5/
├── exercise6/
├── project/                            # Final project
│   ├── README.md                       # Detailed project documentation
│   ├── architecture-sketch/
│   ├── public/
│   │   ├── css/
│   │   ├── images/
│   │   ├── js/
│   │   ├── index.html                  # Main application page
│   │   └── saved_lists.html
│   ├── src/
│   ├── tests/
│   │   ├── e2e/
│   │   └── unit/
│   ├── .env.template
│   ├── CHECKLIST.md
│   ├── jest.config.js
│   ├── package-lock.json
│   ├── package.json
│   └── playwright.config.ts 
```

## Tech Stack

| Category | Technologies/Tools              |
| -------- | ------------------------------- |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend  | Node.js, Express.js             |
| Testing  | Playwright, Jest                |
| Tools    | Git, npm, Nodemon, ESLint, Prettier  |
| Storage  | Browser Local Storage           |

## Requirements

- Node.js (v14 or higher)
- npm

## Installation

1. Clone the repository:

```bash
git clone https://git-iit.fh-joanneum.at/msd-webapp/ws25-students/kadyrova
```

2. Navigate to the project directory:

```bash
cd kadyrova/project
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm run dev
```

5. Open your browser and visit: http://localhost:3000

## Testing

The project uses **Jest** for unit testing and **Playwright** for End-to-End (E2E) testing.

1. Navigate to the project directory:

```bash
cd kadyrova/project
```

2. Start the server:

```bash
npm run dev
```

3. Run All Tests:

Execute both unit and E2E suites sequentially:

```bash
npm test
```

## Architecture-sketch

![architecture-sketch](project/architecture-sketch/architecture.png)