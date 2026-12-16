const { sendResponse } = require('../utils/response');

const getAllUsers = (req, res, next) => {
    try {
        return sendResponse(res, 'Fetching all users');
    } catch (err) {
        next(err);
    }
};

const addUser = (req, res, next) => {
    try {
        return sendResponse(res, 'Adding a new user', 201);
    } catch (err) {
        next(err);
    }
};

const getUserById = (req, res, next) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) {
            const err = new Error('Invalid User ID. ID must be a number.');
            err.statusCode = 400;
            throw err;
        }
        return sendResponse(res, `Fetching user with ID: ${id}`);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllUsers,
    addUser,
    getUserById
};
