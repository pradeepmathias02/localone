import { Router } from 'express';
import passport from 'passport';
import { login, me, signup } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { createToken } from '../utils/jwt.js';
import { env } from '../config/env.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', requireAuth, me);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${env.clientUrl}/login?error=oauth` }),
  (req, res) => {
    const token = createToken(req.user);
    return res.redirect(`${env.clientUrl}/oauth-success?token=${token}`);
  }
);

export default router;
