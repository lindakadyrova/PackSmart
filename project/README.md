# PackSmart - Smart Packing List

A web application that generates personalized packing lists based on travel destination, departure date, and trip duration. The app provides smart suggestions and allows full customization.

## Features

- **Trip Details Form:** Input destination, departure date, and duration.
- **Smart Packing List:** Automatically generated items based on destination weather.
- **Interactive Checklist:** Check/uncheck items as you pack.
- **Custom Items:** Add your own items to any list.
- **Local Storage:** Save and retrieve packing lists locally.
- **Saved Lists Page:** View and manage all saved lists.

## Project Structure

```
project/
├── architecture-sketch/
│   ├── architecture.png
│   └── architecture.puml
├── public/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── icon.png
│   ├── js/
│   │   ├── apiClient.js
│   │   ├── main.js
│   │   ├── navbar.js
│   │   └── saved-lists.js
│   ├── index.html
│   └── saved_lists.html
├── src/
│   ├── items.json
│   └── server.js
├── tests/
│   ├── e2e/
│   │   └── app.spec.js
│   └── unit/
│       └── apiClient.test.js
├── .env.template
├── CHECKLIST.md
├── jest.config.js
├── package-lock.json
├── package.json
├── playwright.config.ts
└── README.md
```

## Idea & Goal

PackSmart fetches real-time weather forecasts for travel destinations to suggest appropriate items automatically (e.g., umbrellas for rain, sunscreen for heat), making trip preparation stress-free and organized.

## Target Audience & Use Cases

- Travelers preparing for vacations or trips
- Weekend getaways
- Business trips
- Family vacations where users need organized packing assistance

Use Case Example: A user enters "London" for next week; the app detects rain and automatically adds "Umbrella" and "Raincoat" to the list.

## Technologies & Tools


| Category | Technologies/Tools                  | Explanation                                                                                                                                                                                |
| -------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Frontend | HTML5, CSS3, Vanilla JavaScript     | Used to build the user interface, handle styling, and implement client-side logic. These technologies were chosen for their simplicity, wide browser support, and no framework dependency. |
| Backend  | Node.js, Express.js                 | Used to implement the server, API endpoints, and business logic. Express was chosen to keep the backend lightweight and easy to structure.                                                 |
| Testing  | Playwright, Jest                    | Jest is used for unit testing and Playwright for end-to-end testing, allowing both isolated logic testing and full user flow validation.                                                   |
| Tools    | Git, npm, Nodemon, ESLint, Prettier | Used to improve development efficiency, maintain code quality, and ensure consistent formatting across the project.                                                                        |
| Storage  | Browser Local Storage               | Used to persist packing lists locally, allowing data to remain available without requiring a database or user authentication.                                                              |


## API Notes

### OpenWeatherMap Integration

The application uses two different endpoints from OpenWeatherMap to provide accurate suggestions:\
Geocoding API: Converts the city name entered by the user into geographic coordinates (lat, lon).\
One Call API 3.0 (Day Summary): Fetches future weather data for a specific date using the coordinates obtained from the Geocoding API.\
Data Points used: The app evaluates the weather summary to decide whether to suggest items for rain, heat, or cold.

### Internal API

The Node.js server acts as a centralized controller and secure gateway:\
GET /api/weather?city={name}&date={YYYY-MM-DD}:\
Logic: First calls the OpenWeather Geocoding API to resolve coordinates, then fetches a day_summary from the One Call 3.0 API.\
Output: Returns a combined JSON object containing the verified city name and daily weather metrics.\
GET /api/items:\
Logic: Reads the local items.json file from the src directory using the fs module.\
Output: Provides the categorized list of packing items (basics, weather-specific, etc.) to the frontend.


## Installation

1. Clone the repository:

```bash
git clone https://git-iit.fh-joanneum.at/msd-webapp/ws25-students/kadyrova
```

2. **Navigate to the project directory:**

```bash
cd kadyrova/project
```

3. **Install dependencies:**

```bash
npm install
```

4. **Set up Environment Variables:**
   Create a `.env` file, copy .env.template into it and add your OpenWeatherMap API Key

5. **Start the server:**

```bash
npm run dev
```

6. Open your browser and visit: http://localhost:3000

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

## Individual Focus & "Own Handwriting"

**Weather-Driven Logic:** Instead of a simple list, the app dynamically generates suggestions by mapping real-time weather summaries (One Call API) to a local item database.