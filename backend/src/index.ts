import express, { Request, Response } from 'express';
import { SHARED_CONSTANT } from '@saas-forge/shared';
import authRoutes from './routes/auth.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send(`SaaS Forge API (TS) is running. Shared constant: ${SHARED_CONSTANT}`);
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
