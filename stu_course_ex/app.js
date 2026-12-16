const express = require('express');
const app = express();

const studentRouter = require('./routes/students');
const courseRouter = require('./routes/courses');

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the Student & Course Portal API!');
});

// Modular Routers
app.use('/students', studentRouter);
app.use('/courses', courseRouter);

// Custom 404 Not Found Handler (placed last)
app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
