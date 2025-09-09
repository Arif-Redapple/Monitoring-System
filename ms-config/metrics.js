const client = require('prom-client'); 

const collectDefaultMetrics = client.collectDefaultMetrics;

const reqResTime = new client.Histogram({
    name: 'http_express_req_res',
    help: 'This tells how much time is taken by request and response',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [1, 50, 100, 200, 400, 500, 800, 1000, 2000],
});

const totalRequestCounter = new client.Counter({
    name: 'total_request',
    help: 'Tells total request',
});


const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.005, 0.01, 0.05, 0.1, 0.3, 0.5, 1, 1.5, 2, 5],
});

module.exports = {
    collectDefaultMetrics,
    reqResTime,
    totalRequestCounter,
    httpRequestDurationSeconds
};