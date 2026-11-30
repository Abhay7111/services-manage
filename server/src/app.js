const express = require('express');
const app = express()
const cors = require('cors')

const authRouter = require('./routes/auth.route');
const servicesRouter = require('./routes/services.route');

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRouter)
app.use('/api/services', servicesRouter)

app.get('/health', (req, res) => {
    res.status(200).json({
        message: "Server health is OK"
    })
})


module.exports = app