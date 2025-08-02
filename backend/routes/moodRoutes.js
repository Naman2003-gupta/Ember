import express from 'express';
import { setMood, getMoods } from '../controllers/moodController.js';

const router = express.Router();

router.post('/set', setMood);
router.get('/:userId', getMoods);

export default router;
