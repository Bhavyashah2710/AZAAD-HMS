
const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');

const userschema = require('./models/userschema');
const Hostel = require('./models/hostelschema');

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

const {
    addRector,
    addStudent
} = require('./controllers/memberController');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Home route
app.get(['/', '/home'], verifyToken, (req, res) => {

    const role = req.user.role.toLowerCase();

    if (role === 'super admin') {
        return res.redirect('/admin');
    }

    if (['hostel', 'rector', 'student'].includes(role)) {
        return res.render(role + '.ejs', { user: req.user });
    }

    res.status(403).send('Access denied');
});

// Privacy policy
app.get('/privacy', (req, res) => {
    res.send(`
        <h1>Privacy Policy</h1>
        <p>AZAAD HMS stores your username, email, enrollment number, mobile number, role and a hashed password to manage your account.</p>
        <p><a href="/register">Back to Register</a></p>
    `);
});

// Register routes
app.get('/register', showRegister);
app.post('/register', registerUser);

// Login routes
app.get('/login', showLogin);
app.post('/login', loginUser);

app.get('/logout', logoutUser);

// Super Admin middleware
function onlySuperAdmin(req, res, next) {
    if (req.user.role.toLowerCase() !== 'super admin') {
        return res.status(403).send('Access denied');
    }

    next();
}

// Role middleware
function onlyRole(role) {
    return (req, res, next) => {
        if (req.user.role.toLowerCase() !== role) {
            return res.status(403).send('Access denied');
        }

        next();
    };
}

// Rector and Student routes
app.post('/add-rector', verifyToken, onlyRole('hostel'), addRector);
app.post('/add-student', verifyToken, onlyRole('rector'), addStudent);

// Admin dashboard
app.get('/admin', verifyToken, onlySuperAdmin, (req, res) => {
    res.render('admin.ejs', { user: req.user });
});

// Add Hostel - MongoDB
app.post('/add-hostel', verifyToken, onlySuperAdmin, async (req, res) => {

    try {

        const {
            hostelName,
            hostelemail,
            hostelpassword,
            totalRooms,
            hostelfor
        } = req.body;

        const hostelType = req.body['hostel-type'];

        if (!hostelName || !hostelemail || !hostelpassword || !totalRooms || !hostelfor || !hostelType) {
            return res.status(400).send(
                'All fields are required. <a href="/admin">Go to Admin Page</a>'
            );
        }

        const exists = await Hostel.findOne({
            hostelName: {
                $regex: `^${hostelName.trim()}$`,
                $options: 'i'
            }
        });

        if (exists) {
            return res.status(409).send(
                'Hostel name already registered. <a href="/admin">Go to Admin Page</a>'
            );
        }

        const hashedPassword = await bcrypt.hash(hostelpassword, 10);

        const newHostel = new Hostel({
            hostelName: hostelName.trim(),
            hostelemail: hostelemail,
            hostelpassword: hashedPassword,
            totalRooms: Number(totalRooms),
            hostelfor: hostelfor,
            hostelType: hostelType
        });

        await newHostel.save();

        res.send(`
            <div style="text-align:center; margin-top:20%;">
                <h2>${hostelName} hostel has been registered successfully!</h2>
                <a href="/admin">Go to Admin Page</a>
            </div>
        `);

    } catch (err) {

        console.log(err);

        res.status(500).send('Hostel registration failed.');
    }
});

// MongoDB connection and server
mongoose.connect('mongodb://localhost:27017/aazaad-hms_db')
.then(() => {

    console.log('MongoDB Connected Successfully');

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });

})
.catch((err) => {
    console.log('MongoDB Connection Error:', err);
});
