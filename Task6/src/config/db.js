const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        // Spin up a brand new MongoDB instance purely in RAM
        const mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        const conn = await mongoose.connect(mongoUri, {
            // Mongoose runtime options
        });

        console.log(`[MongoDB] Memory Server Emulated Successfully!`);
        console.log(`[MongoDB] Connected to dynamic URI: ${mongoUri}`);
    } catch (error) {
        console.error(`[MongoDB] Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
