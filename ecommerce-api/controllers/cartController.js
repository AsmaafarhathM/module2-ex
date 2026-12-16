const { sendResponse } = require('../utils/response');

const getCartForUser = (req, res, next) => {
    try {
        const { userId } = req.params;
        if (isNaN(userId)) {
            const err = new Error('Invalid User ID for cart lookup.');
            err.statusCode = 400;
            throw err;
        }
        return sendResponse(res, `Fetching cart for user with ID: ${userId}`);
    } catch (err) {
        next(err);
    }
};

const addProductToCart = (req, res, next) => {
    try {
        const { userId } = req.params;
        if (isNaN(userId)) {
            const err = new Error('Invalid User ID when adding to cart.');
            err.statusCode = 400;
            throw err;
        }
        return sendResponse(res, `Adding product to cart for user with ID: ${userId}`, 201);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getCartForUser,
    addProductToCart
};
