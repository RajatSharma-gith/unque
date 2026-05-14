import express from 'express';
const router = express.Router();

const { registerUser, loginUser } = await import('../controllers/authController.js');

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;