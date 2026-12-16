const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    console.log('GET /books request received');
    res.send('Here is the list of Books!')
})

router.post('/', (req, res) => {
    console.log('Received book data:', req.body);
    res.send('Books has been added')
})

module.exports = router;