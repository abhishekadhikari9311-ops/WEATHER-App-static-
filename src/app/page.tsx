const weather = {
  city: "San Francisco",
  region: "California",
  temperature: 72,
  description: "Partly cloudy",
  feelsLike: 74,
  humidity: 56,
  wind: 8,
  pressure: 1015,
  sunrise: "6:12 AM",
  sunset: "8:25 PM",
  icon: "☁️",
};

export default function HomePage() {
  return (
    <main className="weather-page">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Weather</span>
          <h1>Today's weather, ready for your next move.</h1>
          <p>
            Search for a city, compare conditions, and see the temperature,
            wind, humidity, and more in a clean, responsive dashboard.
          </p>
        </div>

        <form className="search-panel" action="#">
          <label htmlFor="city-search">Search city</label>
          <div className="search-input-group">
            <input
              id="city-search"
              name="city"
              type="search"
              placeholder="Enter city name"
            />
            <button type="submit">Search</button>
          </div>
        </form>
      </section>

      <section className="weather-grid">
        <article className="weather-summary card">
          <div className="weather-summary__header">
            <div>
              <span className="weather-label">Current location</span>
              <h2>{weather.city}</h2>
              <p>{weather.region}</p>
            </div>
            <div className="weather-icon">{weather.icon}</div>
          </div>

          <div className="weather-temperature">
            <span>{weather.temperature}°</span>
            <p>{weather.description}</p>
          </div>

          <div className="weather-highlights">
            <div>
              <span>Feels like</span>
              <strong>{weather.feelsLike}°</strong>
            </div>
            <div>
              <span>Humidity</span>
              <strong>{weather.humidity}%</strong>
            </div>
            <div>
              <span>Wind</span>
              <strong>{weather.wind} mph</strong>
            </div>
          </div>
        </article>

        <article className="weather-details card">
          <h3>Today’s details</h3>
          <div className="detail-row">
            <span>Pressure</span>
            <strong>{weather.pressure} hPa</strong>
          </div>
          <div className="detail-row">
            <span>Sunrise</span>
            <strong>{weather.sunrise}</strong>
          </div>
          <div className="detail-row">
            <span>Sunset</span>
            <strong>{weather.sunset}</strong>
          </div>
          <div className="detail-row">
            <span>Forecast</span>
            <strong>Light rain expected later tonight.</strong>
          </div>
        </article>
      </section>
    </main>
  );
}
