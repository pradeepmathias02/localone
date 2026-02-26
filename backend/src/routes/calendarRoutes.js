import { Router } from 'express';
import { createEvent, getEvents } from '../controllers/calendarController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', getEvents);
router.post('/', createEvent);

export default router;
