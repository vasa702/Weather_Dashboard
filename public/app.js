// --- 1. HTML கூறுகளுடன் தொடர்புகொள்ளுதல் ---
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const weatherCard = document.getElementById('weather-card');

// Weather card-ல் உள்ள கூறுகள்
const cityNameEl = document.getElementById('cityName');
const weatherDescEl = document.getElementById('weatherDesc');
const temperatureEl = document.getElementById('temperature');
const weatherIconEl = document.getElementById('weatherIcon');
const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');

// --- 2. Search பட்டனைக் கவனித்தல் ---
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

// Enter தட்டினாலும் search செய்ய...
cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

// --- 3. API-யிலிருந்து வானிலையைப் பெறுதல் ---
async function getWeather(city) {
    // UI-ஐ தயார் செய்தல்
    loader.style.display = 'block';         // Loader-ஐக் காட்டு
    errorMessage.style.display = 'none';    // பழைய பிழையை மறை
    weatherCard.style.display = 'none';     // பழைய வானிலையை மறை

    try {
        // உங்கள் Node.js API-ஐ அழைத்தல்
        const response = await fetch(`/api/weather?city=${city}`);
        
        const data = await response.json();

        if (!response.ok) {
            // API-யிலிருந்து வரும் பிழைச் செய்தியைக் காட்டு (e.g., "city not found")
            throw new Error(data.error || 'Something went wrong');
        }

        // வெற்றி! UI-ஐ அப்டேட் செய்
        loader.style.display = 'none';
        updateWeatherUI(data);
        weatherCard.style.display = 'block';

    } catch (error) {
        // பிழையைக் கையாளுதல்
        loader.style.display = 'none';
        errorMessage.textContent = `Error: ${error.message}`;
        errorMessage.style.display = 'block';
        console.error('Failed to fetch weather:', error);
    }
}

// --- 4. HTML-ல் தகவலைப் புதுப்பித்தல் ---
function updateWeatherUI(data) {
    // API response-ல் இருந்து 'data' object-ஐப் பெறுதல்
    // (cache-ல் இருந்து வந்தால் data.data என்றும், openweather-ல் இருந்து வந்தால் data.data என்றும் இருக்கலாம்.
    // உங்கள் router எப்படி அனுப்புகிறது என்பதைப் பொறுத்தது. 
    // நாம் முன்பு `res.json({ source: '...', data: result })` என்று அமைத்தோம்)
    
    const weatherData = data.data; 

    cityNameEl.textContent = weatherData.city;
    weatherDescEl.textContent = weatherData.description;
    temperatureEl.textContent = `${Math.round(weatherData.temperature)}°C`;
    feelsLikeEl.textContent = `${Math.round(weatherData.feels_like)}°C`;
    humidityEl.textContent = `${weatherData.humidity}%`;
    windSpeedEl.textContent = `${weatherData.wind.speed.toFixed(1)} km/h`;
    
    // வானிலை ஐகானை மாற்றுதல்
    weatherIconEl.className = getWeatherIcon(weatherData.weather);
}

// --- 5. வானிலைக்கு ஏற்ப ஐகானை மாற்றுதல் ---
function getWeatherIcon(weatherMain) {
    // Font Awesome கிளாஸ்களைப் பயன்படுத்துகிறோம்
    const baseClass = "fas"; // அடிப்படை கிளாஸ்
    
    switch (weatherMain.toLowerCase()) {
        case 'clouds':
            return `${baseClass} fa-cloud`;
        case 'rain':
        case 'drizzle':
            return `${baseClass} fa-cloud-showers-heavy`;
        case 'thunderstorm':
            return `${baseClass} fa-bolt`;
        case 'snow':
            return `${baseClass} fa-snowflake`;
        case 'clear':
            return `${baseClass} fa-sun`;
        case 'mist':
        case 'fog':
        case 'haze':
            return `${baseClass} fa-smog`;
        default:
            return `${baseClass} fa-question-circle`; // தெரியாத வானிலைக்கு
    }
}