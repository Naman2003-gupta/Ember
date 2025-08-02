// // routes/auth.js
// import express from 'express';
// import { signup, login, getProfile } from '../controllers/authController.js';

// const router = express.Router();

// router.post('/signup', signup);
// router.post('/login', login);
// router.get('/profile', getProfile); // ⬅️ New route to fetch user by email

// export default router;


import express from 'express';
import { signup, login, getProfile } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', authenticateToken, getProfile); // ✅ Protected route

export default router;
