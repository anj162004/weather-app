const apiKey = "3e85b79bb6c61d5d0f8ee6fea62254cc"; // Replace with your API key

document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchBtn");
  const cityInput = document.getElementById("cityInput");
  const resultDiv = document.getElementById("weatherResult");

  searchBtn.addEventListener("click", getWeather);

  cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") getWeather();
  });

  async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
      resultDiv.innerHTML = "Please enter a city name.";
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          resultDiv.innerHTML = "City not found.";
          updateWeatherBackground("default");
        } else {
          resultDiv.innerHTML = "Error fetching weather data.";
          updateWeatherBackground("default");
        }
        return;
      }

      const data = await response.json();

      resultDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      `;

      updateWeatherBackground(data.weather[0].main);

    } catch (error) {
      console.error(error);
      resultDiv.innerHTML = "Error fetching weather data.";
      updateWeatherBackground("default");
    }
  }

  function updateWeatherBackground(condition) {
    let bgUrl = "images/default.jpg";

    switch (condition.toLowerCase()) {
      case "clouds": bgUrl = "images/cloudy.jpg"; break;
      case "rain": bgUrl = "images/rain.jpg"; break;
      case "clear": bgUrl = "images/sunny.jpg"; break;
      case "snow": bgUrl = "images/snow.jpg"; break;
      case "thunderstorm": bgUrl = "images/thunderstorm.jpg"; break;
    }

    document.body.style.backgroundImage = `url('${bgUrl}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
  }
});
