import { Router } from 'express';
import { getSuggestions } from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/suggest', getSuggestions);

export default router;
