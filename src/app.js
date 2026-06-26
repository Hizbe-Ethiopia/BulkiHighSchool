const express = require('express');
const testRoutes = require('./routes/test.routes');

const app = express();
// Student routes
const studentRoutes = require('./routes/student.routes');
app.use('/api/students', studentRoutes);

app.use(express.json());

// mount routes
app.use('/', testRoutes);

app.get('/health', (req, res) => {
    res.json({ message: "API is running" });
});

module.exports = app;