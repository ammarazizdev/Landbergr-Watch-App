import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productsRouter from './routes/products.js';
import ordersRouter from './routes/orders.js';
import uploadRouter from './routes/upload.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/auth', authRouter);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    brand: 'Crown&Co. Haute Horlogerie API',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Crown&Co. Express Backend running on http://localhost:${PORT}`);
});
