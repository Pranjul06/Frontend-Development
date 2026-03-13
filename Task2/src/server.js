require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 4000;

const startServer = () => {
    try {
        app.listen(PORT, () => {
            console.log(`\n=========================================`);
            console.log(`🚀 Task 2 Server Started!`);
            console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
            console.log(`🌐 Application: http://localhost:${PORT}`);
            console.log(`=========================================\n`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
