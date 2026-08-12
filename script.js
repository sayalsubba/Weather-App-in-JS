const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const Card = document.querySelector(".card");
const apiKey = "72a98655439e9b162401511903cc72c6";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value;
    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);

        }
        catch (error) {
            console.error(error);
            displayError(error);

        }
    }
    else {
        displayError("Please Enter a City");
    }

cityInput.value='';
});
async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Could not Fetch Data!!");
    }
    return await response.json();
  
}

function displayWeatherInfo(data) {
const {name:city,
       main:{temp, humidity},
       weather:[{description,id}]
} = data;
Card.textContent = '';
const cityName = document.createElement("h1");
const cityTemp = document.createElement("p");
const cityHumidity = document.createElement("p");
const weatherDescription = document.createElement("p");
const weatherId = document.createElement("p");



cityName.classList.add("cityName");
cityHumidity.classList.add("cityHumidity");

cityName.innerHTML = `City Name: ${city}`;
cityTemp.innerHTML = `Temperature: ${temp}K`
cityHumidity.innerHTML = `Humidity: ${humidity}`;
weatherDescription.innerHTML = `Weather Type: ${description}`;
weatherId.innerHTML = displayEmoji(id);



Card.appendChild(cityName);
Card.appendChild(cityTemp);
Card.appendChild(cityHumidity);
Card.appendChild(weatherDescription);
Card.appendChild(weatherId);

}
function displayEmoji(id) {

switch(true){
    case(id>=200 && id<300):
    return "⛈️ ";
    case(id>=300 && id<400):
    return "☔️ ";
    case(id>=500 && id<600):
    return "☔️ ";
    case(id>=600 && id<700):
    return "❄️ ";
    case(id>=700 && id<800):
    return "🌫️ ";
    case(id === 800):
    return "☀️ ";
    case(id>=801 && id<810):
    return "☁️ ";
    default:
        return "﹖";
}

}

function displayError(message) {
    const errorDisplay = document.createElement("h1");
    errorDisplay.textContent = message;
    Card.textContent = '';
    Card.appendChild(errorDisplay);
    errorDisplay.classList.add("errorDisplay");
}

