const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});

// Routes
// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Hello World! Welcome to the Hello Server!',
        timestamp: new Date().toISOString(),
        availableRoutes: [
            '/',
            '/hello',
            '/goodbye',
            '/time',
            '/user/:name',
            '/status',
            '/about',
            '/api/info',
            '/health'
        ]
    });
});

// Simple hello route
app.get('/hello', (req, res) => {
    res.json({
        greeting: 'Hello!',
        message: 'This is the hello endpoint',
        timestamp: new Date().toISOString()
    });
});

// Goodbye route
app.get('/goodbye', (req, res) => {
    res.json({
        farewell: 'Goodbye!',
        message: 'Thanks for visiting our server',
        timestamp: new Date().toISOString()
    });
});

// Current time route
app.get('/time', (req, res) => {
    const now = new Date();
    res.json({
        current_time: now.toISOString(),
        formatted_time: now.toLocaleString(),
        unix_timestamp: Math.floor(now.getTime() / 1000),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
});

// Personalized greeting route
app.get('/user/:name', (req, res) => {
    const name = req.params.name;
    const age = req.query.age;
    
    const response = {
        greeting: `Hello, ${name}!`,
        message: `Welcome to our server, ${name}!`,
        timestamp: new Date().toISOString()
    };
    
    if (age) {
        response.age_info = `You are ${age} years old`;
        if (age >= 18) {
            response.status = 'adult';
        } else if (age >= 13) {
            response.status = 'teenager';
        } else {
            response.status = 'child';
        }
    }
    
    res.json(response);
});

// Server status route
app.get('/status', (req, res) => {
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();
    
    res.json({
        status: 'Server is running',
        uptime: `${Math.floor(uptime / 60)} minutes ${Math.floor(uptime % 60)} seconds`,
        memory: {
            used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
            total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`
        },
        node_version: process.version,
        platform: process.platform
    });
});

// About route
app.get('/about', (req, res) => {
    res.json({
        name: 'Hello Server',
        version: '1.0.0',
        description: 'A Node.js server that returns different messages on different routes',
        author: 'Student',
        created: '2026-03-23',
        features: [
            'Multiple endpoints with different responses',
            'Request logging',
            'Error handling',
            'JSON responses',
            'Route parameters',
            'Query string support'
        ]
    });
});

// API information route
app.get('/api/info', (req, res) => {
    res.json({
        api_name: 'Hello Server API',
        version: 'v1',
        endpoints: {
            'GET /': 'Welcome message with available routes',
            'GET /hello': 'Simple hello message',
            'GET /goodbye': 'Goodbye message',
            'GET /time': 'Current server time',
            'GET /user/:name': 'Personalized greeting (accepts ?age query)',
            'GET /status': 'Server status and statistics',
            'GET /about': 'About this server',
            'GET /health': 'Health check endpoint'
        },
        examples: {
            'curl http://localhost:3000/': 'Get welcome message',
            'curl http://localhost:3000/user/John': 'Personalized greeting for John',
            'curl http://localhost:3000/user/Jane?age=25': 'Greeting with age information',
            'curl http://localhost:3000/time': 'Get current time'
        }
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// POST endpoint for echo
app.post('/echo', (req, res) => {
    const data = req.body;
    res.json({
        message: 'Echo successful',
        received_data: data,
        timestamp: new Date().toISOString()
    });
});

// PUT endpoint for update simulation
app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    const data = req.body;
    
    res.json({
        message: `Resource ${id} updated successfully`,
        updated_data: data,
        timestamp: new Date().toISOString()
    });
});

// DELETE endpoint
app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    
    res.json({
        message: `Resource ${id} deleted successfully`,
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.originalUrl} not found`,
        available_routes: [
            '/',
            '/hello',
            '/goodbye',
            '/time',
            '/user/:name',
            '/status',
            '/about',
            '/api/info',
            '/health'
        ],
        timestamp: new Date().toISOString()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'Something went wrong on the server',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Hello Server is running on port ${PORT}`);
    console.log(`📱 Open http://localhost:${PORT} in your browser`);
    console.log(`📊 Check http://localhost:${PORT}/api/info for all available endpoints`);
});

module.exports = app;
