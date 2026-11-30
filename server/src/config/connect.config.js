const mongoose = require('mongoose');

function connectToDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(console.log('database connect successfully'))
}

module.exports = connectToDB