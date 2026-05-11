const express = require('express');
const app = express();
const router = require('./routes');

app.use(express.json());

// localhost:3000/ 
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Service is UP',
        metadata: {hostname: req.hostname, method: req.method} });
});

app.use('/students', router);






module.exports = app;  