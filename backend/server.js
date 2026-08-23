import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    message: 'Meller API is running',
  });
});

// Mount Product Routes
app.use('/api/products', productRoutes);

// Catch-all for unhandled routes
app.use((req, res, next) => {
  return res.status(404).json({
    message: 'API endpoint not found',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
