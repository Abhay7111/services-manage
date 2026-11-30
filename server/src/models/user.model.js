const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {type: String, unique: [true, "username must be unique"], required: [true, "username is required"]},
    password: {type: String, required: [true, "user password is required"]},
    email: {type: String, unique: [true, "email must be unique"], required: [true, "useremail is required"]},
    profile: {type: String, default: ""},
    role: {type: String, default: "user", enum: ["admin", "manager", "user"]}
})

const userModel = mongoose.model("user", userSchema);

module.exports = userModel