const express = require('express')
const app = express()
app.use((req, res, next) => {
    console.log("output from middleware 1 !")
    next();
})

app.use((req, res, next) => {
    console.log("output from middleware 2 !")
    res.send("<h1> Hello guys! <h1>")
})

app.listen(3000)

// • Imports Express (require('express')): Loads the Express framework into your file.
// • Initializes App (const app = express()): Creates your Express application instance to manage routes and middleware.
// • Middleware 1 (app.use(...)): Intercepts every incoming request, prints "output from middleware 1 !" in the terminal, and calls next() to pass control forward.
// • Middleware 2 (app.use(...)): Runs next, prints "output from middleware 2 !" in the terminal, and uses res.send() to send the HTML response back to the browser (ending the request cycle).
// • Starts Server (app.listen(3000)): Automatically creates an HTTP server under the hood and listens for incoming traffic on port 3000.