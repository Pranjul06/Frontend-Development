const storageService = require('../services/storage.service');

/**
 * Render the main application form
 */
const renderForm = (req, res) => {
    res.render('index', { 
        errors: [], 
        oldInput: {} 
    });
};

/**
 * Handle the form submission, valid data is passed from middleware
 */
const handleSubmission = (req, res) => {
    const { fullName, email, phone, dob, gender, department, additionalInfo } = req.body;
    
    // Save to our temporary in-memory storage service
    const record = storageService.saveSubmission({
        fullName,
        email,
        phone,
        dob,
        gender,
        department,
        additionalInfo: additionalInfo || 'N/A'
    });
    
    console.log(`\n[TASK 2] New Application Received & Stored (ID: ${record.id})`);
    
    // Redirect to the dashboard to view all stored data
    res.redirect('/dashboard');
};

/**
 * Render the dashboard showing temporarily stored data
 */
const renderDashboard = (req, res) => {
    const data = storageService.getAllSubmissions();
    res.render('dashboard', { submissions: data });
};

module.exports = {
    renderForm,
    handleSubmission,
    renderDashboard
};
