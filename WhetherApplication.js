//69ecfe09ad1f33624c46e3ea2ae4f838   -->api key
//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
// let searchIcon=document.getElementById("search_icon_container");
// searchIcon.addEventListener("click",async()=>{
//     let weatherPromiseResponse=await fetch(`https://api.openweathermap.org/data/2.5/weather?q={Hyderabad}&appid={69ecfe09ad1f33624c46e3ea2ae4f838}`);
//     let weatherReportFile=weatherPromiseResponse.json();
//     let weatherReport=weatherReportFile[0];
//     console.log(weatherReport);
// })
let searchIcon = document.getElementById("search_icon_container");
let searchInput = document.getElementById("search_inputbox");

let cityHeading = document.getElementById("cityname_heading");
let climateStatus = document.getElementById("climate_status_heading");
let temperatureSpan = document.getElementById("climate_status_temperature");

let humidityDiv = document.getElementById("humidity_container");
let windDiv = document.getElementById("wind_container");
let climateImage = document.getElementById("climate_image");

const apiKey = "69ecfe09ad1f33624c46e3ea2ae4f838";

searchIcon.addEventListener("click", async () => {

    let city = searchInput.value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        let data = await response.json();

        if (data.cod === "404") {
            alert("City not found!");
            return;
        }
        console.log(data);
        // Update UI
        cityHeading.innerText = data.name;
        climateStatus.innerText = data.weather[0].main;
        temperatureSpan.innerHTML = `${data.main.temp} <sup>o</sup>C`;

        humidityDiv.innerHTML = `<h2>Humidity</h2><h3>${data.main.humidity}%</h3>`;
        windDiv.innerHTML = `<h2>Wind Speed</h2><h3>${data.wind.speed} m/s</h3>`;

        // 🌦️ Change Image Based on Weather
        let weatherCondition = data.weather[0].main;

        if (weatherCondition === "Clear") {
            climateImage.src = "assets/WeatherSunny.png";
        }
        else if (weatherCondition === "Clouds") {
            climateImage.src = "assets/WeatherClouds.png";
        }
        else if (weatherCondition === "Rain" || weatherCondition === "Drizzle") {
            climateImage.src = "assets/WeatherRain.png";
        }
        else if (weatherCondition === "Snow") {
            climateImage.src = "assets/WeatherSnow.png";
        }
        else if (weatherCondition === "Thunderstorm") {
            climateImage.src = "assets/WeatherThunderStrome.png";
        }
        else {
            climateImage.src = "assets/WeatherAtmosphere.png";
        }

    } catch (error) {
        console.log(error);
        alert("Error fetching weather data");
    }
});
// Enter key search
searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchIcon.click();
    }
});


