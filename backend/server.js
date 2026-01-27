import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('ERROR: MONGO_URI environment variable is not set!');
  console.error('Please create a .env file in the backend directory with:');
  console.error('MONGO_URI=your_mongodb_connection_string');
  console.error('\nFor MongoDB Atlas:');
  console.error('MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority');
  console.error('\nFor local MongoDB:');
  console.error('MONGO_URI=mongodb://localhost:27017/taskmanager');
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('\nPlease check:');
    console.error('1. Your MongoDB connection string is correct');
    console.error('2. MongoDB Atlas cluster is running (if using Atlas)');
    console.error('3. Your IP is whitelisted in MongoDB Atlas (if using Atlas)');
    console.error('4. Network connection is available');
    process.exit(1);
  });

export default app;
