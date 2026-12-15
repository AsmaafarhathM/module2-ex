const express = require('express');
const app = express();

// Dynamic GET route with route parameter (:username) and query parameter (?role=...)
app.get('/welcome/:username', (req, res) => {
    const username = req.params.username;
    const role = req.query.role || 'Guest'; // Fallback to 'Guest' if ?role is omitted

    res.send(`<h1> Welcome ${username}, your role is ${role} <h1>`);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
