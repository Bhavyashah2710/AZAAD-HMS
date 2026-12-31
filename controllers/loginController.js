
const fs = require('fs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'HMS_2026_MY_SECRET_KEY';

const login = fs.readFileSync('./views/login.ejs', 'utf8');

const userFile = './user.json';

const showLogin = (req, res) => {
    res.send(login);
}

const loginUser = async (req, res) => {

    const users = JSON.parse(fs.readFileSync(userFile, 'utf8'));

    const { username, userpassword, userrole, useremail } = req.body;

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

    const token = jwt.sign(
        {
            username: user.username,
            role: user.userrole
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

    if (user.userrole.toLowerCase() === 'super admin')    res.redirect('/admin');
    else  res.redirect('/home');
}

const logoutUser = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
}

module.exports = { showLogin, loginUser, logoutUser };
