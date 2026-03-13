/**
 * Storage Service
 * A simple in-memory data store to handle temporary server-side storage of form submissions.
 * In a real-world scenario, this would interact with a database like MongoDB or PostgreSQL.
 */

const submissions = [];

/**
 * Save a new valid submission descriptor
 * @param {Object} data 
 * @returns {Object} The saved record with an ID and timestamp
 */
const saveSubmission = (data) => {
    const record = {
        id: Date.now().toString(),
        timestamp: new Date(),
        ...data
    };
    
    submissions.push(record);
    return record;
};

/**
 * Retrieve all temporarily stored submissions
 * @returns {Array} Array of submission objects
 */
const getAllSubmissions = () => {
    // Return a copy to prevent direct mutation
    return [...submissions].sort((a, b) => b.timestamp - a.timestamp); // Newest first
};

/**
 * Clear all submissions (Useful for testing)
 */
const clearSubmissions = () => {
    submissions.length = 0;
};

module.exports = {
    saveSubmission,
    getAllSubmissions,
    clearSubmissions
};
