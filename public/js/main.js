const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const status = document.getElementById('status');
const result = document.getElementById('result');


function renderData(src, data) {
result.style.display = 'block';
result.innerHTML = `
<h2>${data.city}, ${data.country || ''} <small>(${src})</small></h2>
<p>${data.weather} — ${data.description}</p>
<ul>
<li>Temp: ${data.temperature.current} °C (feels like ${data.temperature.feels_like} °C)</li>
<li>Humidity: ${data.humidity}%</li>
<li>Pressure: ${data.pressure} hPa</li>
<li>Wind: ${data.wind?.speed ?? '-'} m/s, deg ${data.wind?.deg ?? '-'}</li>
</ul>
`;
}


async function search() {
const city = cityInput.value.trim();
if (!city) return;
status.textContent = 'Loading...';
result.style.display = 'none';
try {
const resp = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
const json = await resp.json();
if (!resp.ok) {
status.textContent = json.error || 'Error fetching weather';
return;
}
status.textContent = '';
renderData(json.source, json.data);
} catch (err) {
status.textContent = 'Network error — could not contact server';
}
}


searchBtn.addEventListener('click', search);
cityInput.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') search(); });