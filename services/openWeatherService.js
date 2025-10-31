const axios = require('axios');

const getCurrentWeatherByCity = async (city) => {
    try {
        const url = `${process.env.BASE_URL}/weather`;
        const params = {
            q: city,
            appid: process.env.API_KEY,
            units: 'metric'
        };
        // ...


// ----> இந்த வரியைச் சேர்க்கவும் <----
console.log("Using API Key:", process.env.API_KEY);
// ----> ----- ----- ----- <----

// டெர்மினலில் என்ன நடக்கிறது என்று பார்க்க ஒரு console.log
console.log(`Attempting to fetch weather for ${city}...`);
// ...

        console.log("Connecting to OpenWeather with URL:", url); // இது டெர்மினலில் வருகிறதா எனப் பார்க்கவும்

        const resp = await axios.get(url, {
            params: params,
            timeout: 10000 // 10 வினாடிகள் timeout
        });

        // pick a friendly payload to return to frontend
const { data } = resp;
return {
    city: data.name,
    country: data.sys.country,
    coords: data.coord,
    weather: data.weather[0].main,
    description: data.weather[0].description,
    temperature: data.main.temp,
    feels_like: data.main.feels_like,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    wind: data.wind,
    clouds: data.clouds.all,
};

    } catch (error) {
        // -----  மிக முக்கியம் -----
        console.error("!!! Axios Error !!!");
        if (error.response) {
            // OpenWeather ஒரு பிழையை அனுப்பியது (401, 404, 500)
            console.error("Data:", error.response.data);
            console.error("Status:", error.response.status);
        } else if (error.request) {
            // Request அனுப்பப்பட்டது, ஆனால் பதில் வரவில்லை
            console.error("Error Request:", error.request);
        } else {
            // வேறு ஏதோ பிழை (DNS, network)
            console.error("Error Message:", error.message);
        }
        // -----  ----- ----- -----

        // பிழையை மேலே அனுப்பவும்
        throw new Error('Failed to get weather data');
    }
};

module.exports = {
    getCurrentWeatherByCity
};
