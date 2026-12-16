const express = require('express');
const path = require('path');
const app = express();

// 1. Serve static files (like public/js/product.js)
app.use(express.static(path.join(__dirname, 'public')));

// 2. Parse incoming JSON payloads sent by Axios
app.use(express.json());

// 3. GET /api/products - Serve the HTML form
app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'view', 'products.html'));
});

// 4. POST /api/products - Receive product from Axios & return it
app.post('/api/products', (req, res) => {
    const data = req.body;
    console.log('Product added on server:', data);
    res.json({ value: data.productName });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
