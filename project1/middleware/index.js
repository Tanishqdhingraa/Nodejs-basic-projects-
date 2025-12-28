const fs = require('fs');

function logresponse(filename) {
    return (req, res, next) => {
        const logEntry = `${Date.now()}: ${req.method}: ${req.path}\n`;

        fs.appendFile(filename, logEntry, (err) => {
            if (err) {
                console.error("Error writing to log file:", err);
            }
            next(); // Always call next() to continue
        });
    };
}

module.exports = {
    logresponse
};
