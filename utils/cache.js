const redis = require('redis');


const REDIS_URL = process.env.REDIS_URL || null;
const CACHE_TTL = parseInt(process.env.CACHE_TTL_SECONDS || '600', 10);


let client;
let ready = false;


async function init() {
if (!REDIS_URL) return Promise.resolve();


client = redis.createClient({ url: REDIS_URL });


client.on('error', (err) => console.warn('Redis client error', err));
client.on('ready', () => { ready = true; console.log('Connected to Redis'); });


await client.connect();
}


async function get(key) {
if (!client || !ready) return null;
try {
return await client.get(key);
} catch (err) {
console.warn('Redis get failed', err.message || err);
return null;
}
}


async function set(key, value, ttl = CACHE_TTL) {
if (!client || !ready) return;
try {
await client.set(key, value, { EX: ttl });
} catch (err) {
console.warn('Redis set failed', err.message || err);
}
}


module.exports = { init, get, set };