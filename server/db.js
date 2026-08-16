const mongoose = require('mongoose');

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log("connected db");
    }
    catch(error) {
        console.log(`Error : ${error.message}`)
    }
}

module.exports = connectDB;