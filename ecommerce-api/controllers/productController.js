const productService = require('../services/productService');

// GET /products
const getAllProducts = (req, res) => {
    const result = productService.getAllProducts();
    res.send(result);
};

// GET /products/:id
const getProductById = (req, res) => {
    const { id } = req.params;
    const result = productService.getProductById(id);
    res.send(result);
};

// POST /products
const addProduct = (req, res) => {
    const result = productService.addProduct();
    res.send(result);
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};
