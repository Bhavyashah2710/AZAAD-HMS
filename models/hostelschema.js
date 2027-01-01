
const mongoose = require('mongoose');

const hostelSchema = new mongoose.Schema({
    hostelName: {
        type: String,
        required: true,
    },
    hostelemail: {
        type: String,
        lowercase: true,
        
    },
    hostelpassword: {
        type: String,
        required: true
    },
    totalRooms: {
        type: Number,
        required: true
    },
    hostelfor: {
        type: String,
        enum: ['male', 'female'],
        required: true
    },
    hostelType: {
        type: String,
        enum: ['single', 'double', 'triple'],
        required: true
    }
});

module.exports = mongoose.model('Hostel', hostelSchema);
