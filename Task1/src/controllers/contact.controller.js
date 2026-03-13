/**
 * Contact Controller
 * Handles business logic for the contact form operations
 */

const renderForm = (req, res) => {
    // We'll pass an empty errors array and oldInput object for the initial load
    res.render('index', { 
        errors: [], 
        oldInput: { username: '', email: '', message: '' } 
    });
};

const handleSubmission = (req, res) => {
    // We extract validated data (validation happens in middleware)
    const { username, email, message } = req.body;
    
    // In a real DB, we would save to model here:
    // await Contact.create({ username, email, message });
    
    console.log(`\n[CONTACT SERVICE] New Submission Processed:`);
    console.log(`Name:    ${username}`);
    console.log(`Email:   ${email}`);
    console.log(`Message: ${message}\n`);

    res.render('result', { username, email, message });
};

module.exports = {
    renderForm,
    handleSubmission
};
