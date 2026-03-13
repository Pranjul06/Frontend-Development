require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

const startServer = () => {
    app.listen(PORT, () => {
        console.log(`\n=========================================`);
        console.log(`🚀 Task 3 Server Started!`);
        console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
        console.log(`🌐 Application: http://localhost:${PORT}`);
        console.log(`=========================================\n`);
    });
};

startServer();
