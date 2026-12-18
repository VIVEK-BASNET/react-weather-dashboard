
import React from 'react'
import '../style/CurrentWeather.css'

function CurrentWeather({
  city,
  region,
  country,
  temperature,
  wind
}) {
  return (
    <div className="current-weather-card">

      <div className="weather-header">
        <div>
          <p className="weather-label">CURRENT WEATHER</p>

          <h2 className="current-weather-city">
            {city}
          </h2>

          <p className="weather-location">
            {[region, country].filter(Boolean).join(', ')}
          </p>
        </div>

        <div className="weather-icon">
          ☀️
        </div>
      </div>

      <div className="weather-main">
        <h1 className="current-weather-temp">
          {temperature}°
        </h1>

        <p className="temperature-unit">
          Celsius
        </p>
      </div>

      <div className="current-weather-details">

        <div className="weather-detail">
          <span className="detail-icon">💨</span>

          <div>
            <p className="detail-label">Wind Speed</p>
            <h3>{wind} km/h</h3>
          </div>
        </div>

        <div className="weather-detail">
          <span className="detail-icon">🌡️</span>

          <div>
            <p className="detail-label">Temperature</p>
            <h3>{temperature} °C</h3>
          </div>
        </div>

      </div>

      <p className="weather-footer">
        Live weather data powered by Open-Meteo
      </p>

    </div>
  )
}

export default CurrentWeather
