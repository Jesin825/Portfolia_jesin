const weatherData = [
  { city: "Kerala", temperature: 36, condition: "Sunny" },
  { city: "Mumbai", temperature: 29, condition: "Rainy" },
  { city: "Delhi", temperature: 19, condition: "Cloudy" },
  { city: "Bangalore", temperature: 15, condition: "Cold" }
];

const grid = document.getElementById("weatherGrid");
weatherData.forEach(data => {
  const card = document.createElement("div");
  card.classList.add("weather-card");
  let icon = "";
  switch (data.condition) {
    case "Sunny":
      icon = "☀️";
      break;
    case "Rainy":
      icon = "🌧️";
      break;
    case "Cloudy":
      icon = "☁️";
      break;
    case "Cold":
      icon = "❄️";
      break;
    default:
      icon = "🌤️";
  }
  if (data.temperature >= 30) {
    card.classList.add("hot");
  } else if (data.temperature >= 20) {
    card.classList.add("mild");
  } else {
    card.classList.add("cool");
  }

  card.innerHTML = `
    <div class="icon">${icon}</div>
    <div class="city">${data.city}</div>
    <div class="temp">${data.temperature}°C</div>
    <div class="condition">${data.condition}</div>`;
  grid.appendChild(card);
});
