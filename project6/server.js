// Import cluster module (used to create child processes for load balancing)
const cluster = require('node:cluster');

// Import OS module (to get number of CPU cores)
const os = require('os');

// Import express for creating the web server
const express = require('express')

// Get total number of CPU cores available
const totalcpus = os.cpus().length; // ✅ correct usage

// If current process is the primary/master process
if (cluster.isPrimary) {
    // Fork worker processes equal to number of CPU cores
    for (let i = 0; i < totalcpus; i++) {
        cluster.fork();
    }
} else {
    // Worker processes will run this code
    const app = express();
    const PORT = 8000

    // Define a route for root URL
    app.get("/", (req, res) => {
        return res.json({ message: `hello from express ${process.pid}` }) // shows worker process id
    })

    // Start the server
    app.listen(PORT, () => {
        console.log(`SERVER IS RUNNING AT PORT ${PORT}`);
    })
}
