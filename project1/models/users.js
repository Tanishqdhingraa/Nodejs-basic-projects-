const mongoose = require('mongoose');

/// SCHEMA 
const userschema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
    },
    lastname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    jobRole: {
        type: String,
    }
}, { timestamps: true });

const user = mongoose.model("User", userschema);

module.exports = user;