const express = require('express');
const app = express();

// 1. Custom Logging Middleware (runs before all routes)
app.use((req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next(); // Pass control to the matching route below
});

// 2. Products Routes
app.get('/products', (req, res) => {
    res.send('Here is the list of all products.');
});

app.post('/products', (req, res) => {
    res.send('A new product has been added.');
});

// 3. Categories Routes
app.get('/categories', (req, res) => {
    res.send('Here is the list of all categories.');
});

app.post('/categories', (req, res) => {
    res.send('A new category has been created.');
});

// 4. Start Server on Port 4000
app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000');
});
