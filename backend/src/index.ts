import express, { Request, Response } from 'express';
import { SHARED_CONSTANT } from '@saas-forge/shared';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send(`SaaS Forge API (TS) is running. Shared constant: ${SHARED_CONSTANT}`);
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
