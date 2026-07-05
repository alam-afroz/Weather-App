import { format } from "date-fns";

export function renderTodaySection() {
  const weatherObject = JSON.parse(localStorage.getItem("weatherObject"));
  console.log(weatherObject);
  document.querySelector(".city").textContent = weatherObject.city;
  let today = `${weatherObject.today}T${weatherObject.timestamp}Z`;
  let date = new Date(today);
  document.querySelector(".today").textContent = format(date, "dd MMM yyyy");
  document.querySelector(".temperature_value").textContent =
    weatherObject.temperature;
  document.querySelector(".condition").textContent = weatherObject.condition;
}
