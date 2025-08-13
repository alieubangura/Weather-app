const apiKey = "628bc82fb3814a6898b201736251108"; // Replace with your real WeatherAPI key

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&aqi=no&alerts=no`
    );
    if (!res.ok) throw new Error("Unable to fetch weather data");
    const data = await res.json();

    if (!data.location) throw new Error("City not found");
    displayCurrentWeather(data);
    displayForecast(data.forecast.forecastday);
  } catch (err) {
    alert(err.message);
  }
}

function displayCurrentWeather(data) {
  const { location, current } = data;

  // Format time: "YYYY-MM-DD HH:mm" → "hh:mm AM/PM"
  const time24 = location.localtime.split(' ')[1]; // "HH:mm"
  const [hourStr, minute] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12; // Convert to 12-hour format

  const formattedTime = `${hour}:${minute} ${ampm}`;

  document.getElementById("currentWeather").innerHTML = `
    <h2>${location.name}, ${location.country}</h2>
    <p class="local-time">Local time: ${formattedTime}</p>
    <img src="https:${current.condition.icon}" alt="${current.condition.text}">
    <h1>${current.temp_c}°C</h1>
    <p>${current.condition.text}</p>
  `;
}


function displayForecast(days) {
  const forecastContainer = document.getElementById("forecast");
  forecastContainer.innerHTML = "";
  days.forEach(day => {
    const date = new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' });
    forecastContainer.innerHTML += `
      <div class="forecast-card">
        <h4>${date}</h4>
        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
        <p>${Math.round(day.day.avgtemp_c)}°C</p>
      </div>
    `;
  });
}

// Search button event
document.getElementById("searchBtn").addEventListener("click", () => {
  const manualCity = document.getElementById("cityInput").value.trim();
  const dropdownCity = document.getElementById("citySelect").value;
  const city = manualCity || dropdownCity;
  if (city) getWeather(city);
  else alert("Please select or enter a city.");
});

// Dropdown change event
document.getElementById("citySelect").addEventListener("change", (e) => {
  if (e.target.value) {
    getWeather(e.target.value);
    document.getElementById("cityInput").value = ""; // Clear manual input when dropdown used
  }
});
