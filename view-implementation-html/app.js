const express = require('express');
const path = require('path');
const app = express();

// GET /api/products - Serves the HTML file from the VIEW folder
app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'view', 'products.html'));
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
