
const express = require('express');
const app = express();
const port = 3000;

const cookieParser = require('cookie-parser');

const verifyToken = require('./middleware/auth');

const {
    showRegister,
    registerUser
} = require('./controllers/registerController');

const {
    showLogin,
    loginUser,
    logoutUser
} = require('./controllers/loginController');

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get(['/', '/home'], verifyToken, (req, res) => {

    res.send(`
        <h1 style="text-align:center; margin-top:15%;">
            Hey <u><b>${req.user.username} (${req.user.role})!</b></u>
        </h1>

        <h2 style="text-align:center;">
            Welcome to AZAAD HMS
        </h2>

        <div style="text-align:center;">
            <a href="/logout">Logout</a>
        </div>
    `);

});

app.get('/privacy', (req, res) => {
    res.send(`
        <h1>Privacy Policy</h1>
        <p>AZAAD HMS stores your username, email, enrollment number, mobile number, role and a hashed password to manage your account.</p>
        <p><a href="/register">Back to Register</a></p>
    `);
});

app.get('/register', showRegister);
app.post('/register', registerUser);

app.get('/login', showLogin);
app.post('/login', loginUser);

app.get('/logout', logoutUser);

const fs = require('fs');

function onlySuperAdmin(req, res, next) {
    if (req.user.role.toLowerCase() !== 'super admin') {
        return res.status(403).send('Access denied');
    }
    next();
}

app.get('/admin', verifyToken, onlySuperAdmin, (req, res) => {
    res.render('admin.ejs', { user: req.user });
});
app.post('/add-hostel', verifyToken, onlySuperAdmin, async (req, res) => {
    const hostels = JSON.parse(fs.readFileSync('./hostel.json', 'utf8'));
    const { hostelName, hostelpassword, totalRooms, hostelfor } = req.body;

    hostels.push({
        hostelName,
        hostelpassword: await require('bcrypt').hash(hostelpassword, 10),
        totalRooms: Number(totalRooms),
        hostelfor,
        hostelType: req.body['hostel-type']
    });
    fs.writeFileSync('./hostel.json', JSON.stringify(hostels, null, 2));

    res.send(`
    <div style="text-align:center; margin-top:20%;">
        <h2>${hostelName} hostel has been registered successfully!</h2>
        <a href="/admin">Go to Admin Page</a>
    </div>
`);
});



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
