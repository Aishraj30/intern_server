// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./src/config/db');
const { notFound, errorHandler } = require('./src/middleware/errorMiddleware');

const authRoutes = require('./src/routes/auth.routes');
const studentRoutes = require('./src/routes/student.routes');
const companyRoutes = require('./src/routes/company.routes');
const adminRoutes = require('./src/routes/auth.routes');
const internshipRoutes = require('./src/routes/intership.routes');
const applicationRoutes = require('./src/routes/application.routes');
const homeRoutes = require('./src/routes/homeRoutes');

// Connect DB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/internships', internshipRoutes);
app.use('/api/applications', applicationRoutes);
// server.js (partial changes — insert near other route imports)

// ... after app.use('/api/internships', internshipRoutes);
app.use('/api/home', homeRoutes);


// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Internship Portal API running' });
});

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
