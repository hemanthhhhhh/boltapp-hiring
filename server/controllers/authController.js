const User = require('../models/User')
const bcrypt = require('bcrypt')

function generateCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

async function register(req, res) {

    try {

        const { email, firstName, lastName } = req.body;

        if (!firstName || !lastName || !email) {
            return res.status(400).json({ error: "All the fields are required to be filled" });
        }

        const existing = await User.findOne({ email });

        if (existing) {
            return res.status(409).json({ error: "Email already registered" });
        }

        const code = generateCode();
        const hashedCode = await bcrypt.hash(code, 10);

        const user = await User.create({
            email,
            firstName,
            lastName,
            codeHash: hashedCode
        })

        return res.status(201).json({
            message: "Registeration successful",
            codeHash: code,
            user: { firstName: user.firstName, lastName: user.lastName, email: user.email }
        })
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Something went wrong" });
    }
}

async function checkEmail(req, res) {
    try {
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({ error: "email is required" })
        }

        const user = await User.findOne({ email });
        return res.json({ registered: user ? true : false })
    }
    catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Something went wrong" })
    }
}

async function verifyCode(req, res) {

    try {

        const { code, email } = req.body;

        if (!email || !code) {
            return res.status(400).json({ error: "email and code are required" })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ error: "user not found" })
        }

        const isMatch = await bcrypt.compare(code, user.codeHash)

        if (!isMatch) {
            return res.status(401).json({ error: "Incorrect code" })
        }
        return res.json({
            message: "Login successful",
            user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email }
        })
    } 
    catch (err) {
        console.log(err)
        return res.status(500).json({error: "error in login"})
    }
}

module.exports = { register, checkEmail, verifyCode }