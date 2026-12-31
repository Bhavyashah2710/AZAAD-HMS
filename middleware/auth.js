
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'HMS_2026_MY_SECRET_KEY';

function verifyToken(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.redirect('/login');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        next();
    }
    catch (err) {
        res.clearCookie('token');
        return res.redirect('/login');
    }
}

module.exports = verifyToken;
