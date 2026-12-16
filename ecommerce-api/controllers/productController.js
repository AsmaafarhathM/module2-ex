const { sendResponse } = require('../utils/response');

const getAllProducts = (req, res, next) => {
    try {
        return sendResponse(res, 'Fetching all products');
    } catch (err) {
        next(err);
    }
};

const addProduct = (req, res, next) => {
    try {
        return sendResponse(res, 'Adding a new product', 201);
    } catch (err) {
        next(err);
    }
};

const getProductById = (req, res, next) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) {
            const err = new Error('Invalid Product ID. ID must be a number.');
            err.statusCode = 400;
            throw err;
        }
        return sendResponse(res, `Fetching product with ID: ${id}`);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
};
