const fs = require('fs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'HMS_2026_MY_SECRET_KEY';

const { readData } = require('./data');

const userFile = './user.json';

const showLogin = (req, res) => {
    res.render('login.ejs');
}

const loginUser = async (req, res) => {

    const { username, userpassword, userrole, useremail } = req.body;

    if (userrole === 'hostel') {
        return loginHostel(req, res);
    }

    const users = readData(userFile);

    // rector aur student ka data unki apni json file me bhi hai
    if (userrole === 'rector') users.push(...readData('./rector.json'));
    if (userrole === 'student') users.push(...readData('./student.json'));

    const user = users.find(user =>
        user.username === username &&
        String(user.userrole).toLowerCase() === String(userrole).toLowerCase() &&
        String(user.useremail).toLowerCase() === String(useremail).toLowerCase()
    );

    if (!user || !userpassword || !user.userpassword || !user.userrole) {
        return res.send('Invalid Username, Email, Password or Role');
    }

    const match = await bcrypt.compare(
        userpassword,
        user.userpassword
    );

    if (!match) {
        return res.send('Invalid Username, Email, Password or Role');
    }

    setToken(res, user.username, user.userrole);

    if (user.userrole.toLowerCase() === 'super admin')    res.redirect('/admin');
    else  res.redirect('/home');
}

const loginHostel = async (req, res) => {

    const { username, userpassword, useremail } = req.body;

    const hostels = readData('./hostel.json').filter(hostel =>
        hostel.hostelName.trim().toLowerCase() === String(username).trim().toLowerCase()
    );

    // same naam ke hostel ho to har ek ka password check hoga
    for (const hostel of hostels) {
        // purane hostel me email save nahi hai, unka sirf password check hoga
        if (hostel.hostelemail && hostel.hostelemail.toLowerCase() !== String(useremail).toLowerCase()) continue;

        if (useremail && userpassword && await bcrypt.compare(userpassword, hostel.hostelpassword)) {
            setToken(res, hostel.hostelName.trim(), 'hostel');
            return res.redirect('/home');
        }
    }

    res.send('Invalid Hostel Name, Email or Password');
}

const setToken = (res, username, role) => {

    const token = jwt.sign(
        {
            username: username,
            role: role
        },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000
    });
}

const logoutUser = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
}

module.exports = { showLogin, loginUser, logoutUser };