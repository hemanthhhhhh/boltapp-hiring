const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    email : {type: String, unique: true, lowercase: true, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    codeHash: {type: String, required: true}
}, {timestamps: true});

module.exports = mongoose.model('User', userSchema);