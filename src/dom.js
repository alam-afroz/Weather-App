import { format } from "date-fns";

import {
  fahrenheitToCelcius,
  mileToKilometre,
  celciusToFahrenheit,
} from "./unitConvert.js";

import overcast from "./assets/overcast.png";
import rain from "./assets/rain.png";
import clear from "./assets/clear.png";
import partially_cloud from "./assets/partially_cloud.png";

export function renderIconOne() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);

  if (weatherObject.condition === "Rain, Overcast") {
    document.querySelector(".icon_one").src = rain;
    document.querySelector(".icon_two").src = rain;
  }
  if (weatherObject.condition === "Overcast") {
    document.querySelector(".icon_one").src = overcast;
    document.querySelector(".icon_two").src = overcast;
  }
  if (weatherObject.condition === "Clear") {
    document.querySelector(".icon_one").src = clear;
    document.querySelector(".icon_two").src = clear;
  }
  if (weatherObject.condition === "Partially cloudy") {
    document.querySelector(".icon_one").src = partially_cloud;
    document.querySelector(".icon_two").src = partially_cloud;
  }
}

export function renderTodaySection() {
  if (localStorage.getItem("weatherObject") != null) {
    const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
    console.log(weatherObject);
    document.querySelector(".city").textContent = weatherObject.city + ",";
    let today = `${weatherObject.today}T${weatherObject.timestamp}Z`;
    let date = new Date(today);
    document.querySelector(".today").textContent = format(date, "dd MMM yyyy");
    document.querySelector(".temperature_value").textContent =
      fahrenheitToCelcius(weatherObject.temperature);
    document.querySelector(".condition").textContent = weatherObject.condition;
  }
}

export function changeTemperatureUnit() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }

  document.getElementById("celcius").addEventListener("change", () => {
    if (document.getElementById("celcius").checked) {
      document.getElementById("fahrenheit").checked = false;

      const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));

      let celciusTemperature = fahrenheitToCelcius(weatherObject.temperature);
      document.querySelector(".temperature_value").textContent =
        celciusTemperature;
      document.querySelector(".temperature_unit").textContent = "C";

      document.querySelector(".feels_like").textContent =
        `Feels like : ${fahrenheitToCelcius(weatherObject.feelsLike)}`;

      document.querySelector(".feels_like_unit").textContent = "C";

      document.querySelector(".tomorrow_temperature").textContent =
        `Temperature : ${fahrenheitToCelcius(weatherObject.temperature)}`;

      document.querySelector(".tomorrow_temperature_unit").textContent = "C";
    }
  });
  document.getElementById("fahrenheit").addEventListener("change", () => {
    fahrenheitUnitChecked();
  });
}

export function renderFeelsLikeSection() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);
  document.querySelector(".feels_like").textContent =
    `Feels like : ${fahrenheitToCelcius(weatherObject.feelsLike)}`;
}

export function renderHumidityAndWindspeedSection() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);
  document.querySelector(".humidity").textContent =
    `Humidity : ${weatherObject.humidity}%`;
  document.querySelector(".windspeed").textContent =
    `Wind : ${mileToKilometre(weatherObject.windSpeed)} km`;
}

export function changeWindspeedUnit() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  document.getElementById("miles").addEventListener("change", () => {
    milesUnitChecked();
  });
}

export function renderSunriseAndSunsetSection() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);
  document.querySelector(".sunrise").textContent =
    `Sunrise : ${weatherObject.sunrise} AM`;
  document.querySelector(".sunset").textContent =
    `Sunset : ${weatherObject.sunset} PM`;
}

export function renderTomorrowSection() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);

  document.querySelector(".tomorrow_date").textContent =
    `Date : ${weatherObject.tomorrow}`;

  document.querySelector(".tomorrow_temperature").textContent =
    `Temperature : ${fahrenheitToCelcius(weatherObject.temperature)}`;

  document.querySelector(".tomorrow_condition").textContent =
    `${weatherObject.condition}`;
}

export function temperatureUI() {
  if (localStorage.getItem("weatherObject") === null) {
    return;
  }
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);

  if (weatherObject.temperature < 32) {
    document.querySelector(".container").dataset.state = "freezing";
  } else if (weatherObject.temperature < 64 && weatherObject.temperature > 32) {
    document.querySelector(".container").dataset.state = "cold";
  } else if (weatherObject.temperature < 75 && weatherObject.temperature > 64) {
    document.querySelector(".container").dataset.state = "mild";
  } else if (weatherObject.temperature < 99 && weatherObject.temperature > 75) {
    document.querySelector(".container").dataset.state = "warm";
  } else if (weatherObject.temperature > 99) {
    document.querySelector(".container").dataset.state = "hot";
  }
}

export function fahrenheitUnitChecked() {
  if (document.getElementById("fahrenheit").checked) {
    document.getElementById("celcius").checked = false;
    const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));

    document.querySelector(".temperature_value").textContent =
      weatherObject.temperature;

    console.log(weatherObject.temperature);
    document.querySelector(".temperature_unit").textContent = "F";

    document.querySelector(".feels_like").textContent =
      `Feels like : ${weatherObject.feelsLike}`;

    document.querySelector(".feels_like_unit").textContent = "F";

    document.querySelector(".tomorrow_temperature").textContent =
      `Temperature : ${weatherObject.temperature}`;

    document.querySelector(".tomorrow_temperature_unit").textContent = "F";
  }
}

export function milesUnitChecked() {
  if (document.getElementById("miles").checked) {
    const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));

    document.querySelector(".windspeed").textContent = ` Wind : ${
      weatherObject.windSpeed
    } miles/h`;
  }
  if (!document.getElementById("miles").checked) {
    const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));

    document.querySelector(".windspeed").textContent =
      ` Wind : ${mileToKilometre(weatherObject.windSpeed)} km/h`;
  }
}
