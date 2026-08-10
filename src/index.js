import { getData } from "./get-data.js";
import { format } from 'date-fns';

let selectedCity = "Paris";
let selectedUnit = "metric"
const dataForecast = await getData(selectedCity, "metric");

async function searchCity(city) {
  const data = await getData(selectedCity, "metric");
  return data;
}

async function displayDataToday(city, unit) {
  const cityDisplay = document.querySelector("#city");
  const temperatureDisplay = document.querySelector("#temperature");
  const conditionsDescription = document.querySelector("#conditionsDescription");
  const dateDisplay = document.querySelector("#date");
  const feelDisplay = document.querySelector("#feel");

  const data = await getData(city, unit);
  const dataToday = data[0];

  cityDisplay.textContent = selectedCity;
  const currentDate = new Date();
  dateDisplay.textContent = format(currentDate, 'EEEE, MMMM dd');
  temperatureDisplay.textContent = dataToday.temp;
  conditionsDescription.textContent = dataToday.conditions;
  feelDisplay.textContent = dataToday.feelslike;
}

(function () {
  const searchBtn = document.querySelector("#searchBtn");
  const input = document.querySelector("#searchInput");
  displayDataToday(selectedCity, selectedUnit);
  searchBtn.addEventListener("click", () => {
    selectedCity = input.value;
    displayDataToday(selectedCity, selectedUnit);
    input.value = "";
  });
})();

console.log(dataForecast);
