import { getWeatherForLocation } from "./weather.js";
import {
  renderTodaySection,
  renderFeelsLikeSection,
  renderHumidityAndWindspeedSection,
  changeTemperatureUnit,
  changeWindspeedUnit,
  renderSunriseAndSunsetSection,
  renderTomorrowSection,
  renderIconOne,
  temperatureUI,
  fahrenheitUnitChecked,
  milesUnitChecked,
} from "./dom.js";

export function getInputLocation() {
  const form = document.querySelector("form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      customInputErrorMessage();
      return;
    }

    await getWeatherForLocation(e.target[0].value);
    document.querySelector(".weather_box").classList.remove("hide");

    renderTodaySection();
    renderFeelsLikeSection();
    renderHumidityAndWindspeedSection();
    renderIconOne();
    temperatureUI();
    renderSunriseAndSunsetSection();
    renderTomorrowSection();
    fahrenheitUnitChecked();
    milesUnitChecked();
    form.reset();
  });
}

document.getElementById("clear_input").addEventListener("click", () => {
  document.querySelector("input").value = " ";
  document.querySelector("form").reset();
});

function customInputErrorMessage() {
  const input = document.getElementById("location");
  const errorInput = document.getElementById("error_input");
  if (input.validity.valueMissing) {
    input.setCustomValidity("required");
    errorInput.classList.add("error");
    errorInput.textContent = "Please enter city";
  } else {
    input.setCustomValidity("");
    errorInput.classList.remove("error");

    errorInput.textContent = "";
  }
}

export function removeInputErrorMessage() {
  document.getElementById("location").addEventListener("input", () => {
    document.getElementById("location").setCustomValidity("");
    document.getElementById("error_input").classList.remove("error");
    document.getElementById("error_input").textContent = "";
  });
}
