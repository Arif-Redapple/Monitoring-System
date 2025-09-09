const express = require('express')

const metricRoute = require('./ms-config/metrics-route');
const { defaultMetrics,customMetricAndLog } = require('./ms-config/metrics-log.middleware');
const logger = require('./ms-config/logger');

const { doSomeHeavyTask } = require('./ms-config/util');

const PORT = 8000
const app = express()


defaultMetrics();
app.use(customMetricAndLog())
app.use('/', metricRoute);




app.get('/', (req, res) => {
    return res.status(200).json({
        status: "success",
        message: `Normal route`
    })
})

app.get('/slow', async (req, res) => {
    try {
        const timeTaken = await doSomeHeavyTask();
        return res.status(200).json({
            status: "success",
            message: `Heavy task completed in ${timeTaken}ms`
        })
    } catch (error) {
        res.locals.errorMessage = error.message;
        return res.status(500).json({
            status: "Error",
            message: `Internal server error`
        })
    }
})


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})