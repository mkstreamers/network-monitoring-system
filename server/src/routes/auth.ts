import { Router } from 'express';
import { AuthService } from '../services/auth';
import { auth } from '../middleware/auth';

const router = Router();

// Login route
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await AuthService.login(username, password);
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    res.status(401).json({ error: message });
  }
});

// Verify token route
router.get('/verify', auth, (req, res) => {
  res.status(200).json({ valid: true });
});

// Change password route
router.post('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!req.user?.id) {
      throw new Error('User ID required');
    }
    
    const result = await AuthService.changePassword(
      req.user.id,
      currentPassword,
      newPassword
    );
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    res.status(400).json({ error: message });
  }
});

// Initialize admin with custom credentials if provided in environment variables
const customAdminCredentials = process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD ? {
  username: process.env.ADMIN_USERNAME,
  password: process.env.ADMIN_PASSWORD,
  email: process.env.ADMIN_EMAIL || 'admin@example.com'
} : undefined;

AuthService.initializeAdmin(customAdminCredentials).catch(console.error);

export default router; 