// Service to get all products
const getAllProducts = () => {
    return 'Fetching all products';
};

// Service to get a single product by ID
const getProductById = (id) => {
    return `Fetching product with ID: ${id}`;
};

// Service to add a new product
const addProduct = () => {
    return 'Adding a new product';
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};
