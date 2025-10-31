# Weather Dashboard


## Setup


1. Clone the project
2. `cp .env.example .env` and fill `OPENWEATHER_KEY` and optionally `REDIS_URL`
3. Install dependencies: `npm install`
4. (Optional) Start Redis locally, e.g. `redis-server` or use Docker
5. Start the app: `npm run dev` (requires nodemon) or `npm start`
6. Open `http://localhost:3000` in your browser


## Notes
- If Redis is not available the app will continue to work but caching will be disabled.
- Error responses:
- `400` for missing parameters
- `404` if OpenWeather says city not found
- `502` if the upstream service is unreachable
- `500` for server errors