require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`\n=========================================`);
    console.log(`🚀 Task 5 REST API Backend Started!`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`✅ Ready to accept React HTTP requests`);
    console.log(`=========================================\n`);
});
