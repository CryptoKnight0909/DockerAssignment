var express = require('express');
var app = express();
var bodyParser = require('body-parser');
const URL = process.env.BACKEND_URL || 'http://localhost:8000/api';
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

app.use(bodyParser.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

// Show form and data
app.get('/', async function(req, res) {
    try {
        let response = await fetch(URL);
        let data = await response.json();
        res.render('index', data);
    } catch (err) {
        console.log(err);
        res.status(500).json({msg:'Internal Server Error'});
    }
});

// Handle form submission and forward to backend
app.post('/submit', async function(req, res) {
    try {
        let response = await fetch('http://backend-host:8000/submit', {
            method: 'POST',
            body: new URLSearchParams(req.body),
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        let result = await response.json();
        res.send(result);
    } catch (err) {
        console.log(err);
        res.status(500).json({msg:'Internal Server Error'});
    }
});

app.listen(3000, function(){
    console.log('Frontend listening on port 3000!');
});