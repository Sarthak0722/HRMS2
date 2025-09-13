import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import { authRoutes } from './routes/auth';
import { errorHandler } from './middleware/errorHandler';
import { connectDatabase } from './config/database';

// Load .env file from the service directory
dotenv.config({ path: path.join(__dirname, '../.env') });

// Debug: Check if JWT secrets are loaded
console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET);
console.log('JWT_REFRESH_SECRET loaded:', !!process.env.JWT_REFRESH_SECRET);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'auth-service' });
});

// Error handling
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Auth service running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start auth service:', error);
    process.exit(1);
  }
};

startServer();
