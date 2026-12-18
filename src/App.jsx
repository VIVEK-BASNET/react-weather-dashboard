
import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [locations, setLocations] = useState([])
  const [searchedLocation, setSearchedLocation] = useState(null)
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Search city
  const getCoordinates = async (cityName) => {
    setLoading(true)
    setError('')
    setWeather(null)
    setForecast([])
    setLocations([])
    setSearchedLocation(null)

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=5&language=en&format=json`

      const geoResponse = await fetch(geoUrl)

      if (!geoResponse.ok) {
        throw new Error('Unable to search for city')
      }

      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found')
      }

      setLocations(geoData.results)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Get weather for selected location
  const getWeather = async (location) => {
    setLoading(true)
    setError('')
    setWeather(null)
    setForecast([])

    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`

      const weatherResponse = await fetch(weatherUrl)

      if (!weatherResponse.ok) {
        throw new Error('Unable to fetch weather data')
      }

      const weatherData = await weatherResponse.json()

      setSearchedLocation(location)

      setWeather({
        temperature: weatherData.current.temperature_2m,
        wind: weatherData.current.wind_speed_10m
      })

      const daily = weatherData.daily

      const forecastItems = daily.time.map((date, index) => ({
        date,
        weatherCode: daily.weather_code[index],
        max: daily.temperature_2m_max[index],
        min: daily.temperature_2m_min[index]
      }))

      setForecast(forecastItems)
      setLocations([])

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Handle search
  const onSearch = (e) => {
    e.preventDefault()

    if (!city.trim()) {
      setError('Please enter a city name.')
      return
    }

    getCoordinates(city.trim())
  }

  return (
    <main className="dashboard">

      <h1>Weather Dashboard</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={onSearch}
        loading={loading}
      />

      {loading && (
        <p className="loading">Loading weather...</p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* Location Selection */}

      {locations.length > 0 && !loading && (
        <div className="location-results">
          <h3>Select your city</h3>

          {locations.map((location) => (
            <button
              key={location.id}
              className="location-option"
              onClick={() => getWeather(location)}
            >
              <strong>{location.name}</strong>

              <small>
                {[location.admin1, location.country]
                  .filter(Boolean)
                  .join(', ')}
              </small>
            </button>
          ))}
        </div>
      )}

      {/* Current Weather and Forecast */}

      {weather && !loading && (
        <>
          <CurrentWeather
            city={searchedLocation.name}
            region={searchedLocation.admin1}
            country={searchedLocation.country}
            temperature={weather.temperature}
            wind={weather.wind}
          />

          <Forecast forecast={forecast} />
        </>
      )}

    </main>
  )
}

export default App
