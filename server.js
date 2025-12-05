// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import { notFound, errorHandler } from './src/middleware/errorMiddleware.js';

import authRoutes from './src/routes/auth.routes.js';
import studentRoutes from './src/routes/student.routes.js';
import companyRoutes from './src/routes/company.routes.js';
import internshipRoutes from './src/routes/intership.routes.js';
import applicationRoutes from './src/routes/application.routes.js';
import homeRoutes from './src/routes/homeRoutes.js';

dotenv.config();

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
app.use('/api/internships', internshipRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/home', homeRoutes);


// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Internship Portal API running' });
});

app.use("/certificates", express.static("uploads/certificates"));


// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
