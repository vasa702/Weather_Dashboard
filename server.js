require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const weatherRouter = require('./routes/weather');
const cache = require('./utils/cache');


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// Initialize redis (non-blocking)
cache.init().catch(err => {
console.warn('Redis not available — continuing without cache:', err.message || err);
});


app.use('/api/weather', weatherRouter);


app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Global error handler
app.use((err, req, res, next) => {
console.error(err);
if (res.headersSent) return next(err);
res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});


app.listen(PORT, () => {
console.log(`Server listening on http://localhost:${PORT}`);
});