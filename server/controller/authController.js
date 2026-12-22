const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const User = require("../models/User")

const isText = (value) => typeof value === "string" && value.trim() !== ""

const login = async (req, res) => {
    const { userName, password } = req.body || {}
    if (!isText(userName) || !isText(password)) {
        return res.status(400).json({ message: "userName and password are required" })
    }
    const foundUser = await User.findOne({ userName }).lean()
    if (!foundUser || !foundUser.active || !(await bcrypt.compare(password, foundUser.password))) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    const userInfo = {
        _id: foundUser._id, fullName: foundUser.fullName, roles: foundUser.roles,
        userName: foundUser.userName, email: foundUser.email
    }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1h" })
    res.json({ token: accessToken })
}

const register = async (req, res) => {
    // roles is never taken from the client; the model default is "User"
    const { userName, fullName, email, phone, password } = req.body || {}
    if (![userName, fullName, email, password].every(isText)) {
        return res.status(400).json({ message: "All fields are required" })
    }
    if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters" })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Invalid email" })
    }
    if (await User.findOne({ userName }).lean()) {
        return res.status(409).json({ message: "duplicate userName" })
    }
    const hashedPwd = await bcrypt.hash(password, 10)
    await User.create({ userName, fullName, email, phone, password: hashedPwd })
    res.status(201).json({ message: "User created" })
}

module.exports = { login, register }

