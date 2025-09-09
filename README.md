# Monitering System 

## 1. Install dependencies:

	npm i prom-client winston winston-loki response-time
	
## 2. Copy ms-config file to the root folder of your app 

## 3. Go to ms-config folder and run:

	docker compose up -d
	

## 4. Paste the following code in index.js/app.js file:

	const metricRoute = require('./ms-config/metrics-route');
	const { defaultMetrics,customMetricAndLog } = require('./ms-config/metrics-log.middleware');
	const logger = require('./ms-config/logger');

		
	defaultMetrics();
	app.use(customMetricAndLog())
	app.use('/', metricRoute);
	
## 5. Test:

	1. http://localhost:8000/metrics    ---> you will see your server metrics
	2. http://localhost:9090            ---> to check your prometheus server running
	3. http://localhost:3100/metrics	---> check loki
	
	app.get('/my-route', async (req, res) => {
		try {
		    // perform task
		    return res.status(200).json({
		        status: "success",
		        message: `Your custom message`
		    })
		} catch (error) {
		    res.locals.errorMessage = error.message;    // Bind errorMessage to res if you want to log the error message
		    return res.status(500).json({
		        status: "Error",
		        message: `Internal server error`
		    })
		}
	})
	
	
## 6. Grafana dashboard 

	i. Visit http://localhost:3000    ---> login using username 'admin' and password 'admin'	
	
	ii. Go to home click on add data source then:
		
		a. select Prometheus --> enter prometheus server URL as http://ip-address:9090  (as prometheus server is running on docker) --> click save and test
		b. select Loki --> enter URL as http://ip-address:3100 --> save and test
	
	iii. From grafana dashboard goto data source --> click on prometheus --> get uid from url. Replace all prom-uid to the copied uid in ms-config/grafana-dashboard.json file
		 From grafana dashboard goto data source --> click on loki --> get uid from url. Replace all loki-uid to the copied uid in ms-config/grafana-dashboard.json file
		
	iii. GO TO: dashboard -> create dashboard -> click import dashboard -> click upload dashboard JSON file -> and upload the grafana-dashboard.json file present in ms-config folder --> click import
	
	
## 7. For custom log:
	
	import logger from ms-config and use:
		a. logger.info("Normal Log");          ---> for normal log
		b. logger.error("Error Log");          ---> for error log
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	