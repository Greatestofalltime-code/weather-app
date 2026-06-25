function WeatherCard({ data }) {
    const {
        name,
        sys,
        main,
        weather,
        wind,
        visibility,
    } = data;

    const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    const tempC = Math.round(main.temp);
    const feelsLike = Math.round(main.feels_like);
    const humidity = main.humidity;
    const windSpeed = Math.round(wind.speed * 3.6);
    const visibilityKm = (visibility / 1000).toFixed(1);
    const description = weather[0].description;

    return (
        <div className="weather-card">

            {/*CITY AND COUNTRY */}
            <h2 className="city-name">{name}</h2>
            <p className="country">{sys.country}</p>

            {/*WEATHER ICON */}
            <img
                src={iconUrl}
                alt={description}
                className="weather-icon"
            />

      {/* TEMPERATURE */}
      <div className="temperature">{tempC}°C</div>
      <p className="feels-like">Feels like {feelsLike}°C</p>

      {/* DESCRIPTION */}
      <p className="description">{description}</p>

      {/* DETAILS GRID */}
      <div className="weather-details">
        <div className="detail-item">
          <span className="label">Humidity</span>
          <span className="value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">Wind</span>
          <span className="value">{windSpeed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="label">Visibility</span>
          <span className="value">{visibilityKm} km</span>
        </div>
      </div>

    </div>
  );
}

export default WeatherCard;