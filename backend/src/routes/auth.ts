import { Router } from 'express';
import { signup, login, getProfile } from '../controllers/auth.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);

export default router;
