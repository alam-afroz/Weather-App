import { getWeatherForLocation } from "./weather.js";

import { renderTodaySection } from "./dom.js";

import { getInputLocation, removeInputErrorMessage } from "./input.js";

import { fahrenheitToCelcius } from "./unitConvert.js";

import "./style.css";

getWeatherForLocation(localStorage.getItem("city"));
getInputLocation();
renderTodaySection();

removeInputErrorMessage();
