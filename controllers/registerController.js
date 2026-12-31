
const fs = require('fs');
const bcrypt = require('bcrypt');

const register = fs.readFileSync('./views/register.ejs', 'utf8');

const userFile = './user.json';

const showRegister = (req, res) => {
    res.send(register);
}

const registerUser = async (req, res) => {

    const users = JSON.parse(fs.readFileSync(userFile, 'utf8'));

    const { username, password, email, enrollmentNumber, mobileNumber, role } = req.body;

    if (!['Super Admin', 'student', 'rector'].includes(role)) {
        return res.status(403).send('This role is not allowed');
    }

    const existingUser = users.find(user =>
        user.useremail === email ||
        user.userenrollmentNumber === enrollmentNumber
    );

    if (users.some(user => String(user.username).toLowerCase() === String(username).toLowerCase())) {
        return res.status(409).send('Username already taken. <a href="/register">Try another</a>');
    }

    if (existingUser) {
        return res.redirect('/login');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        username: username,
        userpassword: hashedPassword,
        useremail: email,
        userenrollmentNumber: enrollmentNumber,
        usermobileNumber: mobileNumber,
        userrole: role
    };

    users.push(newUser);

    fs.writeFileSync(userFile, JSON.stringify(users, null, 2));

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
}

module.exports = { showRegister, registerUser };
