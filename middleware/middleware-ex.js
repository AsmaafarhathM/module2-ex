const express = require('express');
const app = express();

// 1. Custom middleware function that adds a property to req
const addUserMiddleware = (req, res, next) => {
    req.user = "Guest";
    next(); // Pass control to the route handler
};

// 2. Apply the middleware to the /welcome route
app.get('/welcome', addUserMiddleware, (req, res) => {
    res.send(`<h1>Welcome, ${req.user}!</h1>`);
});

app.listen(3000, () => {
    console.log("Server is up and running on port 3000! Ready to handle requests.");
});
