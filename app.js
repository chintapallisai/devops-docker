
const express = require('express');
const os = require('os');
const app = express();

const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || '1.0.0';

// Request logging
app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} ${req.method} ${req.url}`
    );
    next();
});

// Homepage
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>DevOps Project</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #0f172a;
                    color: white;
                    text-align: center;
                    padding: 80px 20px;
                }
                .container {
                    background: #1e293b;
                    padding: 40px;
                    border-radius: 15px;
                    max-width: 700px;
                    margin: auto;
                }
                h1 { color: #38bdf8; }
                .status { color: #22c55e; }
                a { color: #38bdf8; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>DevOps End-to-End Project</h1>
                <h2>Application deployed successfully!</h2>
                <p class="status">Status: Running</p>
                <p>Version: ${VERSION}</p>
                <p>Hostname: ${os.hostname()}</p>
                <p>Environment: ${process.env.NODE_ENV || 'development'}</p>
                <hr>
                <p>GitHub | Jenkins | Docker | AWS | Terraform</p>
                <a href="/health">Health Check</a> |
                <a href="/version">Version</a> |
                <a href="/info">Server Info</a>
            </div>
        </body>
        </html>
    `);
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Application version
app.get('/version', (req, res) => {
    res.json({
        version: VERSION
    });
});

// Server information
app.get('/info', (req, res) => {
    res.json({
        hostname: os.hostname(),
        platform: os.platform(),
        architecture: os.arch(),
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || 'development'
    });
});

// Handle invalid endpoints
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found'
    });
});

// Start application
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
    console.log(`Application version: ${VERSION}`);
});
