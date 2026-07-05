export function fahrenheitToCelcius(fahrenheitTemp) {
  const celciusTemp = (fahrenheitTemp - 32) * (5 / 9);
  return celciusTemp.toFixed(1);
}

export function mileToKilometre(windspeed) {
  const speedInKm = windspeed * 1.60934;
  return speedInKm.toFixed(2);
}
