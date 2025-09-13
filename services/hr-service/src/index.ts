import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { departmentRoutes } from './routes/department';
import { leaveRoutes } from './routes/leave';
import { errorHandler } from './middleware/errorHandler';
import { connectDatabase } from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/departments', departmentRoutes);
app.use('/api/leave-requests', leaveRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'hr-service' });
});

// Error handling
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`HR service running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start HR service:', error);
    process.exit(1);
  }
};

startServer();
