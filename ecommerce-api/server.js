const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const { sendErrorResponse } = require('./utils/response');

app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

// 404 Handler for undefined routes
app.use((req, res, next) => {
    const err = new Error(`Route ${req.originalUrl} not found`);
    err.statusCode = 404;
    next(err);
});

// Centralized Error-Handling Middleware (must have 4 parameters & stay last)
app.use((err, req, res, next) => {
    console.error('Centralized Error Log:', err.message);
    return sendErrorResponse(res, err);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
