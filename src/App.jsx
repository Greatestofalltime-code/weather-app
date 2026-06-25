import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedCity, setSearchedCity] = useState("");

  const fetchWeather = async (city) => {
    // Reset previous state
    setIsLoading(true);
    setError(null);
    setWeather(null);
    setSearchedCity(city);

    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      // City not found
      if (response.status === 404) {
        throw new Error(`City "${city}" not found. Check the spelling and try again.`);
      }

      // Other API errors
      if (!response.ok) {
        throw new Error("Failed to fetch weather. Please try again.");
      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      // Always runs — whether success or error
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Header />

      <SearchBar
        onSearch={fetchWeather}
        isLoading={isLoading}
      />

      <div className="content">
        {isLoading && <LoadingSpinner city={searchedCity} />}
        {error && <ErrorMessage message={error} />}
        {weather && <WeatherCard data={weather} />}
      </div>
    </div>
  );
}

export default App;