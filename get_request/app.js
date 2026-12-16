const express = require('express');
const path = require('path');
const app = express();

// 1. Middleware to parse HTML form data (populates req.body)
app.use(express.urlencoded({ extended: true }));

// 2. GET /api/products - Serves the HTML form
app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'view', 'products.html'));
});

// 3. POST /api/products - Handles the form submission when "Add Product" is clicked
app.post('/api/products', (req, res) => {
    const productName = req.body.productName;
    console.log('Submitted Product:', productName);
    res.send(`<h1>Product "${productName}" has been added!</h1>`);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
