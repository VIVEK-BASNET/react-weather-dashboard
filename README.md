
# Weather Dashboard (React)

A React + Vite weather application. Search for a city, select the correct location from the search results, and view current weather conditions with a 5-day forecast.

**Live Demo:** https://vivek-basnet.github.io/react-weather-dashboard/

**GitHub Repository:** https://github.com/VIVEK-BASNET/react-weather-dashboard

## Features

- Search for cities using the Open-Meteo Geocoding API.
- Display multiple matching locations with city, region, and country.
- Show current temperature and weather conditions.
- Display feels-like temperature, humidity, wind speed, and precipitation.
- Show a 5-day weather forecast.
- Loading indicators while fetching weather data.
- Error handling for invalid city searches.
- Responsive user interface.

## Technologies Used

- React
- JavaScript
- Vite
- HTML5
- CSS3
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API

## What I Learned

- Managing component state using React Hooks.
- Lifting state up and sharing data between components.
- Passing data through props.
- Rendering lists using `map()` and unique keys.
- Fetching API data using `fetch()` and `async/await`.
- Handling loading and error states.
- Building and deploying a React application.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/VIVEK-BASNET/react-weather-dashboard.git
   ```

2. Open the project folder:

   ```bash
   cd react-weather-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Build for Production

```bash
npm run build
```

## Weather Data

Weather information is provided by [Open-Meteo](https://open-meteo.com/).

No API key is required.
