const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb connected");
    } catch (error) {
        console.log("Failed to connect to database", error);
        process.exit(1);
    }
};

module.exports = connectDB;