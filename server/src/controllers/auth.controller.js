const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const expiryDate = `${2}Day`

async function register(req, res) {
    const { username, password, email } = req.body

    const missFiled = [];
    if (!username) missFiled.push('username');
    if (!email) missFiled.push('email');
    if (!password) missFiled.push('password');
    if (missFiled.length > 0) {
        return res.status(400).json({
            message: `${missFiled.join(' and ')} ${missFiled.length > 1 ? 'both are' : 'is'} required`
        })
    }

    const uniqueUser = await userModel.findOne({
        $or: [{ username },
        { email }]
    });
    if (uniqueUser) {
        if (uniqueUser.username === username && uniqueUser.email === email) {
            return res.status(409).json({
                message: "username and email both are already exist"
            })
        }

        return res.status(409).json({
            message: `${uniqueUser.username === username ? 'username' : 'email'} is already exist`
        })
    }

    const hash = await bcrypt.hash(password, 13)
    const createUser = await userModel.create({
        username,
        password: hash,
        email
    })

    const token = jwt.sign({
        id: createUser._id,
        username: createUser.username,
        role: createUser.role
    },
        process.env.JWT_SECRET,
        { expiresIn: expiryDate }
    )

    res.cookie('token', token)

    res.status(200).json({
        message: "user successfully registered",
        createUser: { username, email }
    })
}

async function login(req, res) {
    const { username, password } = req.body;

    const missingField = [];
    if (!username) missingField.push('username')
    if (!password) missingField.push('password')
    if (missingField.length > 0) {
        return res.status(400).json({
            message: `${missingField.join(' and ')} ${missingField.length > 1 ? 'both are' : 'is'} required`
        })
    }

    const userExist = await userModel.findOne({ username })
    if (!userExist) {
        return res.status(400).json({
            message: "user not exist"
        })
    }

    const isPassowordValid = await bcrypt.compare(password, userExist.password)
    if (!isPassowordValid) {
        return res.status(400).json({
            message: "password is not matching"
        })
    }
    const token = jwt.sign({
        id: userExist._id,
        username: userExist.username,
        role: userExist.role
    },
        process.env.JWT_SECRET,
        { expiresIn: expiryDate }
    )
    res.cookie("token", token)


    res.status(200).json({
        message: "you are loggedin successfully"
    })
}

async function GetMe(req, res) {
    try {
        const userId = req.user?.id || req.user?._id || req.user

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const existUser = await userModel.findById(userId).select('-password');
        if(!existUser) {
            return res.status(404).json({
                message: "user not found"
            })
        }

        return res.status(200).json({
            message: "this is your username",
            user: [existUser.username, existUser.email, existUser.profile]
        })
    } catch (err) {
        console.error("GetMe error : ", err)
        return res.status(500).json({
            message: "internal server error"
        })
    }
}

module.exports = {
    register,
    login,
    GetMe
}