function getWeather() {
  const apiKey = "29820dac4d31ad0e3f0032a409a5d2f5"; 
  const city = document.getElementById("city").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const temp = data.main.temp;
      const weather = data.weather[0].description;

      document.getElementById("result").innerHTML = `
        <h2>${city}</h2>
        <p>Temperature: ${temp}°C</p>
        <p>Weather: ${weather}</p>
      `;
    })
    .catch(error => {
      alert("City name thappa irukku check pannu!");
    });
}
