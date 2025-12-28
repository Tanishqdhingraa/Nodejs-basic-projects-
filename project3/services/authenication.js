const jwt = require('jsonwebtoken');

const secret = 'superman@123'; // In production, use process.env.JWT_SECRET

function createTokenforuser(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageurl: user.profileimage, // Fixed this line
        role: user.role,
    };
    return jwt.sign(payload, secret, { expiresIn: '1h' }); // Added expiry
}

function validatetoken(token) {
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return null; // Invalid token
    }
}

module.exports = {
    validatetoken,
    createTokenforuser
};
