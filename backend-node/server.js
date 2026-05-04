// Service: RateService | Responsibility: Fetches real-time exchange rates and caches them to prevent rate limiting.
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET']
}));

let cache = {
    data: null,
    timestamp: 0,
    base: null
};
const CACHE_DURATION = 60 * 1000; // 60 seconds

app.get('/health', (req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
});

app.get('/api/rates', async (req, res) => {
    const base = (req.query.base || 'INR').toUpperCase();
    const target = (req.query.target || 'USD').toUpperCase();
    
    try {
        const now = Date.now();
        let source = 'cached';

        // Check if cache is invalid (either no data, different base, or expired)
        if (!cache.data || cache.base !== base || (now - cache.timestamp > CACHE_DURATION)) {
            const response = await axios.get(`https://open.er-api.com/v6/latest/${base}`);
            cache.data = response.data;
            cache.timestamp = now;
            cache.base = base;
            source = 'live';
        }
        
        const rates = cache.data.rates;
        
        if (!rates || !rates[target]) {
            return res.status(400).json({ error: `Rate for target ${target} not available.` });
        }

        const rate = rates[target];
        const inverse = 1 / rate;

        res.json({
            rate: rate,
            inverse: inverse,
            timestamp: cache.data.time_last_update_unix * 1000, // convert to ms
            source: source,
            base: base,
            target: target
        });
    } catch (error) {
        console.error("Error fetching rates:", error.message);
        res.status(500).json({ error: "Failed to fetch exchange rates" });
    }
});

app.listen(PORT, () => {
    console.log(`RateService listening on port ${PORT}`);
});
