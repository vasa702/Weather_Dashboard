const express = require('express');
const router = express.Router();
const openWeather = require('../services/openWeatherService');
const cache = require('../utils/cache');


// GET /api/weather?city=London
router.get('/', async (req, res, next) => {
try {
const city = (req.query.city || '').trim();
if (!city) return res.status(400).json({ error: 'City query param is required, e.g. /api/weather?city=London' });


const cacheKey = `weather:${city.toLowerCase()}`;


// Try cache first
const cached = await cache.get(cacheKey);
if (cached) {
return res.json({ source: 'cache', data: JSON.parse(cached) });
}


// Fetch from OpenWeather
const result = await openWeather.getCurrentWeatherByCity(city);


// Cache result (fire & forget)
cache.set(cacheKey,JSON.stringify(result),3600).catch((err) => console.warn('cache set failed', err.message || err));


res.json({ source: 'openweather', data: result });
} catch (err) {
// Map known errors from service to HTTP codes
if (err.isNotFound) return res.status(404).json({ error: err.message });
if (err.isExternal) return res.status(502).json({ error: 'Weather service unavailable. ' + (err.message || '') });
next(err);
}
});


module.exports = router;