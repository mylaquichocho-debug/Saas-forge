import { Router } from 'express';
import { login, signup, getMe } from '../controllers/auth.js';
import { authenticate } from '../middleware/auth.js';

const router: Router = Router();

router.post('/login', login);
router.post('/signup', signup);
router.get('/me', authenticate, getMe);

export default router;
