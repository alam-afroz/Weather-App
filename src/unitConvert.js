export function fahrenheitToCelcius(fahrenheitTemp) {
  const celciusTemp = (fahrenheitTemp - 32) * (5 / 9);
  return celciusTemp.toFixed(1);
}
