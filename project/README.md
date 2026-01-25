# PackSmart - Smart Packing List
A web application that generates personalized packing lists based on travel destination, departure date, and trip duration. The app provides smart suggestions and allows full customization.

## Features
**Trip Details Form:** Input destination, departure date, and duration\
**Smart Packing List:** Automatically generated items based on destination\
**Interactive Checklist:** Check/uncheck items as you pack\
**Custom Items:** Add your own items to any list\
**Local Storage:** Save and retrieve packing lists\
**Saved Lists Page:** View and manage all saved lists


## Project Structure

```
project/
    ├── README.md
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


## Idea & Goal
A web app that generates personalized packing lists based on weather forecasts for travel destinations. Users enter trip details, and the app suggests appropriate items automatically.

## Target Audience & Use Cases
- Travelers preparing for vacations or trips
- Weekend getaways
- Business trips
- Family vacations where users need organized packing assistance

## Technologies & Tools
- Vanilla JavaScript, HTML, CSS
- OpenWeatherMap API for weather data
- Local Storage for data persistence
- Playwright for UI testing

## Timeline & Milestones
1. Start with basic HTML/CSS - Simple input form and layout
2. Add fake data logic - Hardcoded weather and packing suggestions first
3. Build core features - Checklist, save/load with Local Storage
4. Integrate real API - Replace fake weather data with OpenWeatherMap
5. Polish & test - Responsive design, UI improvements, testing

## Repository Issues (Backlog)
1. **Set up project structure** - [enhancement] - 2h
2. **Implement OpenWeatherMap API integration** - [feature] - 4h
3. **Create packing suggestion algorithm** - [feature] - 3h
4. **Add Local Storage functionality** - [feature] - 2h
5. **Make UI responsive for mobile** - [design] - 3h