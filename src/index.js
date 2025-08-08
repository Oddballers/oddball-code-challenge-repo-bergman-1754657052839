const express = require('express');
const client = require('prom-client');

const app = express();
const port = process.env.PORT || 3000;

// BUG: Metrics endpoint on wrong path
const register = new client.Registry();
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  registers: [register],
});

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    // BUG: Missing environment info
  });
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  // BUG: Wrong method call
  res.end(await register.metrics());
});

// TODO: Add database connection check
// TODO: Add Redis connection check
// TODO: Add proper error handling middleware

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});