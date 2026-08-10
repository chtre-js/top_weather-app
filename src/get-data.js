const API_KEY = "";

async function getData(city, unit, range) {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/${range}?unitGroup=${unit}&key=${API_KEY}&contentType=json`);
    const json = await response.json();
    return range === "today" ? json.currentConditions : json.days;
}

export { getData };