function getForecastInfo(code) {
  if (code === 0) return { label: 'Clear', icon: '☀️' }
  if ([1, 2, 3].includes(code)) return { label: 'Cloudy', icon: '🌤️' }
  if ([45, 48].includes(code)) return { label: 'Fog', icon: '🌫️' }
  if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Drizzle', icon: '🌦️' }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: 'Rain', icon: '🌧️' }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: '❄️' }
  if ([95, 96, 99].includes(code)) return { label: 'Storm', icon: '⛈️' }
  return { label: 'Unknown', icon: '🌡️' }
}

function Forecast({ forecast }) {
  const formatDay = (date, index) => {
    if (index === 0) return 'Today'
    return new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' })
  }

  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>
      <div className="forecast-grid">
        {forecast.map((day, index) => {
          const info = getForecastInfo(day.weatherCode)
          return (
            <article className="forecast-card" key={day.date}>
              <h3>{formatDay(day.date, index)}</h3>
              <span className="forecast-icon" aria-label={info.label}>{info.icon}</span>
              <p className="forecast-condition">{info.label}</p>
              <p className="forecast-temperatures">
                <strong>{Math.round(day.max)}°</strong>
                <span>{Math.round(day.min)}°</span>
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Forecast
