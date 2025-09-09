const client = require('prom-client');
const responseTime = require('response-time')
const { totalRequestCounter, reqResTime, collectDefaultMetrics, httpRequestDurationSeconds } = require('./metrics');
const logger = require('./logger');

const defaultMetrics = () => {
    return collectDefaultMetrics({ register: client.register });
}

const customMetricAndLog = () => {
    return responseTime((req, res, time) => {
    if (req.path !== '/metrics') {
        totalRequestCounter.inc();

        reqResTime.labels({
            method: req.method,
            route: req.url,
            status_code: res.statusCode
        }).observe(time)

        const durationInSeconds = time / 1000;
        httpRequestDurationSeconds.labels({
            method: req.method,
            route: req.url,
            code: res.statusCode
        }).observe(durationInSeconds)

        const logData = {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            responseTime: `${time.toFixed(2)}ms`
        };

        if (res.statusCode >= 400) {
            logData['errorMessage'] = res.locals.errorMessage || 'NA';
            logger.error("Request failed", logData);
        } else {
            logger.info("Request completed", logData);
        }
    }

})
}

module.exports = { defaultMetrics, customMetricAndLog }