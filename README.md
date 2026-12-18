# Weather Dashboard

A React + Vite weather dashboard that uses the free Open-Meteo Geocoding and Forecast APIs.

## Features
- Search for a city
- View current temperature and weather condition
- View feels-like temperature, humidity, wind speed, and precipitation
- View a five-day forecast
- Loading and error states
- Responsive layout

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Weather data: https://open-meteo.com/
# Weather Dashboard (React)

A React + Vite weather app. Search for a city, choose the right place from the results, and see the current weather and a 5-day forecast.

**Live demo:** (add your link here)

![Weather Dashboard screenshot](screenshot.png)

## Features
- City search with a list of matches (name, region and country)
- Current temperature, weather condition, feels-like temperature, humidity, wind speed and precipitation
- 5-day forecast
- Loading and error messages

## Technologies
React, Vite, JavaScript (fetch, async/await), CSS, Open-Meteo Geocoding and Forecast APIs. No API key is needed.

## What I learned
- Lifting state up (the city state lives in App)
- Passing data to components with props
- Rendering lists with map and key
- Handling loading and error states

## Run locally
npm install
npm run dev

## Build
npm run build

Weather data by [Open-Meteo](https://open-meteo.com/).
