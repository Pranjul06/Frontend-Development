const http = require('http');

const baseURL = 'http://localhost:8000/api';

const printHeader = (title) => {
    console.log(`\n========================================`);
    console.log(`🧪 TEST: ${title}`);
    console.log(`========================================`);
};

// Simple async fetch wrapper for standard Node.js since native fetch is experimental depending on version
const makeRequest = (method, path, data = null, token = null) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 8000,
            path: `/api${path}`,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(body) }));
        });

        req.on('error', reject);

        if (data) req.write(JSON.stringify(data));
        req.end();
    });
};

const runVerification = async () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Task 6 Automated Verification Suite`);
    console.log(`🔐 Validating BCrypt Hashing, MongoDB inserts, and JWTs`);
    console.log(`======================================================\n`);

    // Dynamic test data
    const randomNum = Math.floor(Math.random() * 10000);
    const testUsername = `user_${randomNum}`;
    const testEmail = `dev_${randomNum}@cognifyz.test`;
    const testPassword = `SecretPassword!123`;
    let jwtToken = '';

    try {
        // ------------------------------------------------------------------------
        // 1. REGISTER NEW USER (Creates DB Record + BCrypt Hash)
        // ------------------------------------------------------------------------
        printHeader('Registering User & Generating JWT');
        
        const regPayload = {
            username: testUsername,
            email: testEmail,
            password: testPassword
        };
        
        const regData = await makeRequest('POST', '/auth/register', regPayload);
        
        console.log(`Response Status: ${regData.status}`);
        if (regData.status === 201) {
            console.log(`✅ Registration Successful.`);
            console.log(`🔐 Received JSON Web Token: ${regData.data.data.token.substring(0, 30)}...`);
            jwtToken = regData.data.data.token; // Save token for protected route
        } else {
            console.log(`❌ Registration Failed: ${JSON.stringify(regData.data)}`);
            process.exit(1);
        }

        // ------------------------------------------------------------------------
        // 2. BLOCK UNAUTHORIZED REQUESTS (Missing JWT)
        // ------------------------------------------------------------------------
        printHeader('Testing Protected Auth Middleware (No Token)');
        
        const blockedData = await makeRequest('GET', '/auth/profile');
        
        console.log(`Response Status: ${blockedData.status}`);
        if (blockedData.status === 401) {
            console.log(`✅ Middleware successfully blocked access: ${blockedData.data.message}`);
        } else {
            console.log(`❌ Security Failure - Route was not protected!`);
            process.exit(1);
        }

        // ------------------------------------------------------------------------
        // 3. SECURE ACCESS TO PROTECTED ROUTE (Sending JWT Header)
        // ------------------------------------------------------------------------
        printHeader('Testing Protected Route (Valid JWT Provided)');
        
        const profileData = await makeRequest('GET', '/auth/profile', null, jwtToken);
        
        console.log(`Response Status: ${profileData.status}`);
        console.log(`Response Data:`, profileData.data.data);

        if (profileData.status === 200 && profileData.data.data.email === testEmail) {
            console.log(`✅ Token mathematically verified by Express.`);
            console.log(`✅ Mongoose pulled user profile using Token ID payload.`);
        } else {
            console.log(`❌ Secure Access Failed.`);
            process.exit(1);
        }

        // ------------------------------------------------------------------------
        // 4. BCRYPT PASSWORD LOGIN VERIFICATION
        // ------------------------------------------------------------------------
        printHeader('Testing Login Encryption Compare (bcrypt.compare)');
        
        // Let's test with the WRONG password to guarantee security blocks it
        const loginFailPayload = {
            email: testEmail,
            password: 'WrongPasswordOops111' 
        };
        
        const loginFailData = await makeRequest('POST', '/auth/login', loginFailPayload);
        if (loginFailData.status === 401) {
            console.log(`✅ System correctly rejected invalid plaintext password against DB Hash.`);
        } else {
            console.log(`❌ System accepted an invalid password! ERROR.`);
            process.exit(1);
        }

        // Now test with the CORRECT password
        const loginSuccessPayload = {
            email: testEmail,
            password: testPassword // Exactly what we registered with
        };
        
        const loginSuccessData = await makeRequest('POST', '/auth/login', loginSuccessPayload);
        if (loginSuccessData.status === 200) {
            console.log(`✅ System successfully verified plaintext password against Mongoose Bcrypt Hash!`);
            console.log(`🔐 Issued fresh Login JWT: ${loginSuccessData.data.data.token.substring(0, 30)}...`);
        } else {
            console.log(`❌ Failed to verify correct password!`);
            process.exit(1);
        }

        console.log(`\n======================================================`);
        console.log(`🌟 ALL TASK 6 VERIFICATION CHECKS PASSED!`);
        console.log(`======================================================\n`);


    } catch (err) {
        console.error("Test Script Fatal Error:", err);
    }
};

runVerification();
