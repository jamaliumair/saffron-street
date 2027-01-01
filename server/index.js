import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import menuRoutes from './routes/menu.js';
import orderRoutes from './routes/orders.js';

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
}));

app.use(express.json({ limit: '32kb' }));

app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Saffron Street API is running.',
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found.',
  });
});

app.use((error, req, res, next) => {
  if (error.status && error.status < 500) {
    return res.status(error.status).json({
      message: error.type === 'entity.parse.failed'
        ? 'Invalid JSON.'
        : error.message,
    });
  }

  console.error(error.message);

  res.status(503).json({
    message: 'Database temporarily unavailable. Please check MySQL and try again.',
  });
});

// Run locally
if (!process.env.VERCEL) {
  const port = Number(process.env.PORT || 4000);

  app.listen(port, () => {
    console.log(`Saffron Street API: http://localhost:${port}`);
  });
}

// Export for Vercel
export default app;