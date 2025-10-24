const express = require('express');
const bodyParser = require('body-parser');
const  errorHandler  = require('./middleware/errorHandler');
const routes = require('./routes/index.routes');
const cors = require('cors')
const morgan = require('morgan');
const app = express();


// Connect to the database
   const corsOptions = {
        origin: ['http://localhost:4200', 'http://13.204.82.12'], // Replace with your client's origin
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allowed HTTP methods
        credentials: true, // Allow sending cookies/authentication headers
        optionsSuccessStatus: 200 // Some legacy browsers (IE11, various SmartTVs) choke on 204
    };

app.use(cors(corsOptions));
app.use(morgan('dev'));


// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/api/', routes);

app.use(errorHandler);

module.exports = app;