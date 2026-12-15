const express = require('express');
const app = express();

// Products routes
app.get('/products', (req, res) => {
    res.send('Here is the list of all products.');
});

app.post('/products', (req, res) => {
    res.send('A new product has been added.');
});

// Categories routes
app.get('/categories', (req, res) => {
    res.send('Here is the list of all categories.');
});

app.post('/categories', (req, res) => {
    res.send('A new category has been created.');
});

// Wildcard route for all undefined routes (Express 5 syntax)
app.all('/{*splat}', (req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1>');
});

// Start server on port 4000
app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000');
});
