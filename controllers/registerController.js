const bcrypt = require('bcrypt');
const User = require('../models/userschema');
const Hostel = require('../models/hostelschema');

const { allAccounts } = require('./data');

const showRegister = (req, res) => {
    res.render('register.ejs');
};

const registerUser = async (req, res) => {
    try {
        const {
            username,
            password,
            email,
            enrollmentNumber,
            mobileNumber,
            role
        } = req.body;

        if (!['Super Admin'].includes(role)) {
            return res.status(403).send('This role is not allowed');
        }

        if (!username || !password || !email || !enrollmentNumber || !mobileNumber) {
            return res.status(400).send('All fields are required');
        }

        const existingUser = await User.findOne({
            $or: [
                { useremail: email },
                { userenrollmentNumber: enrollmentNumber },
                { username: { $regex: `^${username}$`, $options: 'i' } }
            ]
        });

        if (existingUser) {
            return res.status(409).send(
                'User already exists. <a href="/register">Try again</a>'
            );
        }

        if (allAccounts().some(user =>
            String(user.username).toLowerCase() === String(username).toLowerCase()
        )) {
            return res.status(409).send(
                'Username already taken. <a href="/register">Try another</a>'
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const nayauser = new User({
            username: username,
            userpassword: hashedPassword,
            useremail: email,
            userenrollmentNumber: enrollmentNumber,
            usermobileNumber: mobileNumber,
            userrole: role
        });

        await nayauser.save();

        res.send(`
            <h1 style="text-align:center; margin-top:15%;">
                Dear <u><b>${username}</b></u>,
            </h1>

            <h2 style="text-align:center;">
                Welcome to AZAAD HMS!
            </h2>

            <h3 style="text-align:center; color:green;">
                Your registration was successful!
            </h3>

            <p style="text-align:center;">
                <a href="/login">Go to Login</a>
            </p>
        `);

    } catch (err) {
        console.log(err);
        res.status(500).send('Registration failed. Please try again.');
    }
};

module.exports = { showRegister, registerUser };