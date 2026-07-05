import { getWeatherForLocation } from "./weather.js";

import { renderTodaySection } from "./dom.js";

import "./style.css";

getWeatherForLocation(localStorage.getItem("city"));
getInputLocation();
renderTodaySection();

function getInputLocation() {
  const form = document.querySelector("form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      customInputErrorMessage();
      return;
    }

    await getWeatherForLocation(e.target[0].value);
    renderTodaySection();

    // localStorage.setItem("city", e.target[0].value);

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
    errorInput.textContent = "Please enter city";
  } else {
    input.setCustomValidity("");
    errorInput.textContent = "";
  }
}
