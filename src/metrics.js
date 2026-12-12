const client = require('prom-client');
const register = new client.Registry();
client.collectDefaultMetrics({ register });
const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2, 5],
  registers: [register]
});
function metricsMiddleware(req, res, next) {
  const end = httpDuration.startTimer();
  const prefix = /^\/(notes|auth)(?:\/|$)/.exec(req.path)?.[0].replace(/\/$/, '') || '';
  res.on('finish', () => {
    const path = req.route?.path;
    const route = typeof path === 'string' ? prefix + (path === '/' && prefix ? '' : path) : 'unmatched';
    end({ method: req.method, route, status: String(res.statusCode) });
  });
  next();
}
module.exports = { register, metricsMiddleware };
