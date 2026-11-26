const dns = require("node:dns");

// Use Google DNS for Node.js DNS lookups
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB Atlas");
    }
    catch (err) {
        console.error("Database connection failed:", err.message);
        throw err;
    }
}

module.exports = connectToDB;