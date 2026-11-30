const express = require('express');
const app = express()
const cors = require('cors')

const authRouter = require('./routes/auth.route');

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRouter)

app.get('/health', (req, res) => {
    res.status(200).json({
        message: "Server health is OK"
    })
})


module.exports = app