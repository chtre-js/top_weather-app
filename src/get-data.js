const API_KEY = "FGS7CFVEPVSRSWVN2MJCF83HA";

async function getData(city, unit) {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/next7days?unitGroup=${unit}&key=${API_KEY}&contentType=json`);
    const json = await response.json();
    return json.days;
}

export { getData };