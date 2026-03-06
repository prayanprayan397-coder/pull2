const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");


function showLoading(){
weatherResult.innerHTML = `
<div class="loading">
<div class="spinner"></div>
<p>Loading weather...</p>
</div>
`;
}

function showError(message){
weatherResult.innerHTML = `
<div class="error">
<p>${message}</p>
</div>
`;
}

function displayWeather(data){

const city = data.name;
const temp = data.main.temp;
const weather = data.weather[0].description;

weatherResult.innerHTML = `
<h2>${city}</h2>
<p>Temperature: ${temp} °C</p>
<p>Weather: ${weather}</p>
`;
}


async function getWeather(city){

try{

showLoading();

const response = await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

displayWeather(response.data);

}catch(error){

showError("City not found. Please try again.");

}

}


searchBtn.addEventListener("click", () => {

const city = cityInput.value.trim();

if(city === ""){
showError("Please enter a city name");
return;
}

getWeather(city);

cityInput.value="";

});


cityInput.addEventListener("keypress",(event)=>{

if(event.key==="Enter"){
searchBtn.click();
}

});