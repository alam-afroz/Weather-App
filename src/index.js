import { getWeatherForLocation } from "./weather.js";

import {
  renderTodaySection,
  changeTemperatureUnit,
  renderFeelsLikeSection,
  renderHumidityAndWindspeedSection,
  changeWindspeedUnit,
  renderSunriseAndSunsetSection,
  renderTomorrowSection,
} from "./dom.js";

import { getInputLocation, removeInputErrorMessage } from "./input.js";

import { fahrenheitToCelcius } from "./unitConvert.js";

import "./style.css";
console.log(localStorage.getItem("city"));

if (localStorage.getItem("city") === null) {
  if (document.getElementById("location").validity.valueMissing === false) {
    localStorage.setItem("city", document.getElementById("location").value);
  }
  document.querySelector(".weather_box").classList.add("hide");
}

// getWeatherForLocation(localStorage.getItem("city"));

getInputLocation();

renderTodaySection();
renderFeelsLikeSection();
renderHumidityAndWindspeedSection();

removeInputErrorMessage();
changeTemperatureUnit();
changeWindspeedUnit();
renderSunriseAndSunsetSection();
renderTomorrowSection();
