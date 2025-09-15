import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;
    try {
      setError("");
      setWeather(null);

      // Step 1: Get coordinates for the city
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0)
        throw new Error("City not found");

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get current weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      setWeather({
        city: name,
        country,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
        weathercode: weatherData.current_weather.weathercode,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🌤 Weather Now (Free API)</h1>
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          className="form-control w-50 me-2"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn btn-primary" onClick={getWeather}>
          Search
        </button>
      </div>

      {error && <p className="text-danger text-center">{error}</p>}

      {weather && (
        <div className="card mx-auto" style={{ maxWidth: "400px" }}>
          <div className="card-body text-center">
            <h3>{weather.city}, {weather.country}</h3>
            <h4>{weather.temperature}°C</h4>
            <p>💨 Wind: {weather.windspeed} km/h</p>
            <p>Weather code: {weather.weathercode}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
