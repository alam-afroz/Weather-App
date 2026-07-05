import { renderTodaySection } from "./dom.js";

async function fetchDataForLocation(location) {
  console.log("city entered :", location);
  try {
    const responseForLocation = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=ETUKJULHHX7MHTCVMKHWGLHUW&contentType=json`,
    );
    console.log(responseForLocation);
    if (responseForLocation.ok === false) {
      throw new Error("nothing");
    }
    const locationData = await responseForLocation.json();
    console.log(locationData);
    return locationData;
  } catch (e) {
    console.log("this city doesn't exist");
  }
}

async function getWeatherForLocation(location) {
  try {
    if (location === null) {
      return;
    }
    let locationData = await fetchDataForLocation(location);
    console.log(locationData);
    const locationWeather = {
      city: locationData.address.toUpperCase(),
      today: locationData.days[0].datetime,
      tomorrow: locationData.days[1].datetime,
      tomorrowTemperature: locationData.days[1].temp,
      tomorrowCondition: locationData.days[1].conditions,
      temperature: locationData.currentConditions.temp,
      condition: locationData.currentConditions.conditions,
      feelsLike: locationData.currentConditions.feelslike,
      humidity: locationData.currentConditions.humidity,
      windSpeed: locationData.currentConditions.windspeed,
      sunrise: locationData.currentConditions.sunrise,
      sunset: locationData.currentConditions.sunset,
      timestamp: locationData.currentConditions.datetime,
    };
    localStorage.setItem("city", location);

    localStorage.setItem("weatherObject", JSON.stringify(locationWeather));
  } catch (e) {
    // alert("city name wrong");
    errorMessage();
  }
}

function errorMessage() {
  document.getElementById("error_input").classList.add("error");
  document.getElementById("error_input").textContent =
    "City name was not real, try again";
}

export { fetchDataForLocation, getWeatherForLocation };
