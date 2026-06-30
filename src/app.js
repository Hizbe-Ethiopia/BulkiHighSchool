const express = require('express');
<<<<<<< HEAD
const testRoutes = require('./routes/test.routes');

const app = express();
// Student routes
const studentRoutes = require('./routes/student.routes');
app.use('/api/students', studentRoutes);

app.use(express.json());

// mount routes
app.use('/', testRoutes);

=======
const app = express();

const cors = require('cors');

// ✅ This allows frontend access
app.use(cors({
    origin: "http://localhost:5173"
}));
// JSON parsing
app.use(express.json());

// ROUTES
const studentRoutes = require('./routes/student.routes');
app.use('/api/students', studentRoutes);

// HEALTH CHECK
>>>>>>> da73730 (Initial commit - ERP student system)
app.get('/health', (req, res) => {
    res.json({ message: "API is running" });
});

<<<<<<< HEAD
=======
// ERROR HANDLER (MUST BE LAST)
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

>>>>>>> da73730 (Initial commit - ERP student system)
module.exports = app;