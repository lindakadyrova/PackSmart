# Web Application Development - Project & Exercises (WS25)

This repository contains the final project "PackSmart" – a packing list generator that creates customized packing lists based on destination, departure date, and trip duration – along with weekly exercises that demonstrate progressive learning throughout the Web Application Development course.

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
└── project/                           # Final project
    ├── README.md                      # Detailed project documentation
    ├── package.json                   
    ├── server.js                      
    ├── index.html                     # Main application page
    ├── saved_lists.html               
    ├── src/
    │   ├── items.json                 # Packing items list
    │   └── tests/                     
    ├── public/                        
    │   ├── css/                       
    │   ├── js/                        
    │   └── images/                    
```

## Tech Stack

| Category | Technologies/Tools |
|--|--|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Testing | Playwright, ESLint |
| Tools | Git, npm, Nodemon |
| Storage | Browser Local Storage |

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

## Architecture-sketch

![architecture-sketch](project/architecture-sketch/architecture.png)