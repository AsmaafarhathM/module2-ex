const express = require('express')
const app = express();
const orderRouter = require('./orders')
const userRouter = require('./users')

app.use("/orders", orderRouter);
app.use("/users", userRouter);


app.listen(3000, () => {
    console.log('Server is running on port 3000')
})