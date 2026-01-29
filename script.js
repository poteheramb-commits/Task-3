const API_KEY = "170798d2587f4e0ad36c569a18d4d588";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = "Please enter a city name";
    return;
  }

  fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        result.innerHTML = "City not found ❌";
        return;
      }

      result.innerHTML = `
        <p><strong>City:</strong> ${data.name}</p>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
      `;
    })
    .catch(error => {
      result.innerHTML = "Error fetching data";
      console.error(error);
    });
}
