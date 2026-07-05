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

getWeatherForLocation(localStorage.getItem("city"));

getInputLocation();
renderTodaySection();
renderFeelsLikeSection();
renderHumidityAndWindspeedSection();

removeInputErrorMessage();
changeTemperatureUnit();
changeWindspeedUnit();
renderSunriseAndSunsetSection();
renderTomorrowSection();
