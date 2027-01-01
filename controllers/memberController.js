
const bcrypt = require('bcrypt');
const User = require('../models/userschema');

// Rector registration
const addRector = async (req, res) => {
    try {
        const {
            username,
            password,
            email,
            enrollmentNumber,
            mobileNumber
        } = req.body;

        if (!username || !password || !email || !mobileNumber) {
            return res.status(400).send('All fields are required. <a href="/home">Go Back</a>');
        }

        const exists = await User.findOne({
            $or: [
                { username: { $regex: `^${username}$`, $options: 'i' } },
                { useremail: email },
                ...(enrollmentNumber ? [{ userenrollmentNumber: enrollmentNumber }] : [])
            ]
        });

        if (exists) {
            return res.status(409).send('Username, Email or Enrollment Number already registered. <a href="/home">Go Back</a>');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newRector = new User({
            username: username,
            userpassword: hashedPassword,
            useremail: email,
            userenrollmentNumber: enrollmentNumber,
            usermobileNumber: mobileNumber,
            userrole: 'rector',
            hostelName: req.user.username
        });

        await newRector.save();

        res.send(`
            <div style="text-align:center; margin-top:20%;">
                <h2>Rector has been registered successfully!</h2>
                <a href="/home">Go Back</a>
            </div>
        `);

    } catch (err) {
        console.log(err);
        res.status(500).send('Rector registration failed.');
    }
};


// Student registration
const addStudent = async (req, res) => {
    try {
        const {
            username,
            password,
            email,
            enrollmentNumber,
            mobileNumber
        } = req.body;

        if (!username || !password || !email || !mobileNumber || !enrollmentNumber) {
            return res.status(400).send('All fields are required. <a href="/home">Go Back</a>');
        }

        const rector = await User.findOne({
            username: req.user.username,
            userrole: 'rector'
        });

        if (!rector) {
            return res.status(404).send('Rector not found.');
        }

        const exists = await User.findOne({
            $or: [
                { username: { $regex: `^${username}$`, $options: 'i' } },
                { useremail: email },
                { userenrollmentNumber: enrollmentNumber }
            ]
        });

        if (exists) {
            return res.status(409).send('Username, Email or Enrollment Number already registered. <a href="/home">Go Back</a>');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newStudent = new User({
            username: username,
            userpassword: hashedPassword,
            useremail: email,
            userenrollmentNumber: enrollmentNumber,
            usermobileNumber: mobileNumber,
            userrole: 'student',
            hostelName: rector.hostelName
        });

        await newStudent.save();

        res.send(`
            <div style="text-align:center; margin-top:20%;">
                <h2>Student has been registered successfully!</h2>
                <a href="/home">Go Back</a>
            </div>
        `);

    } catch (err) {
        console.log(err);
        res.status(500).send('Student registration failed.');
    }
};

module.exports = { addRector, addStudent };
