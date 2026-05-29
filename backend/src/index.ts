import express, { Request, Response, Express } from 'express';
import { SHARED_CONSTANT } from '@saas-forge/shared';
import authRoutes from './routes/auth.js';
import teamRoutes from './routes/teams.js';
import projectRoutes from './routes/projects.js';
import taskRoutes from './routes/tasks.js';
import dotenv from 'dotenv';

dotenv.config();

export const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send(`SaaS Forge API (TS) is running. Shared constant: ${SHARED_CONSTANT}`);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}
