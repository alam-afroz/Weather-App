async function fetchDataForLocation(location) {
  console.log(location);

  const responseForLocation = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=ETUKJULHHX7MHTCVMKHWGLHUW&contentType=json`,
  );

  const locationData = await responseForLocation.json();

  console.log(locationData);

  return locationData;
}

async function getWeatherForLocation(location) {
  let locationData = await fetchDataForLocation(location);

  console.log(locationData);

  const locationWeather = {
    city: locationData.address.toUpperCase(),
    today: locationData.days[0].datetime,
    temperature: locationData.currentConditions.temp,
    condition: locationData.currentConditions.conditions,
    feelsLike: locationData.currentConditions.feelslike,
    humidity: locationData.currentConditions.humidity,
    windSpeed: locationData.currentConditions.windspeed,
    sunrise: locationData.currentConditions.sunrise,
    sunset: locationData.currentConditions.sunset,
  };

  console.log(locationWeather);
}

getWeatherForLocation("mumbai");

export { fetchDataForLocation, getWeatherForLocation };
