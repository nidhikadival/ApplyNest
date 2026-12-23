const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    location: {
        type: String
    },
    salary: {
        type: String
    },
    dateApplied: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
        default: 'Applied'
    },
    jobUrl: {
        type: String
    },
    notes: {
        type: String
    }
});

module.exports = mongoose.model('Application', applicationSchema);