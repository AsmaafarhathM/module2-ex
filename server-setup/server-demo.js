const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log("Server is up and running on port 3000! Ready to handle requests.");
});
// • const express = require('express');: Imports the Express module from your node_modules folder so you can use it in this file.
// • const app = express();: Creates an instance of an Express application (app), which you will later use to define routes and middleware.
// • app.listen(3000, () => { ... });: Tells the server to start listening for incoming network requests on port 3000.
// • console.log("Server is up and running...");: This is a callback function passed to app.listen(). It executes automatically one time as soon as the server successfully starts, letting you know in the terminal that everything is working.
