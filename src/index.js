import { getWeatherForLocation } from "./weather.js";

import {
  renderTodaySection,
  changeTemperatureUnit,
  renderFeelsLikeSection,
  renderHumidityAndWindspeedSection,
  changeWindspeedUnit,
  renderSunriseAndSunsetSection,
  renderTomorrowSection,
  renderIconOne,
  temperatureUI,
} from "./dom.js";

import { getInputLocation, removeInputErrorMessage } from "./input.js";

import { fahrenheitToCelcius } from "./unitConvert.js";

import "./style.css";

function handleForEmptyLocalStorage() {
  if (localStorage.getItem("city") === null) {
    if (document.getElementById("location").validity.valueMissing === false) {
      localStorage.setItem("city", document.getElementById("location").value);
    }
    document.querySelector(".weather_box").classList.add("hide");
  }
}
handleForEmptyLocalStorage();

const weatherData = JSON.parse(localStorage.getItem("weatherObject"));
console.log(weatherData);
if (weatherData.condition === "Rain, Overcast") {
  document.querySelector(".icon").dataset.state = "overcast";
}

getInputLocation();
temperatureUI();
renderTodaySection();
renderIconOne();
renderFeelsLikeSection();
renderHumidityAndWindspeedSection();

removeInputErrorMessage();
changeTemperatureUnit();
changeWindspeedUnit();
renderSunriseAndSunsetSection();
renderTomorrowSection();
