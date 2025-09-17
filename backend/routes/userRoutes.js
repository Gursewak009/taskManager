import express from 'express';
import { getAllUsers, updateUserRole } from '../controllers/userController.js';
import auth from '../middleware/authMiddleware.js';
import role from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', auth, role(['SuperAdmin']), getAllUsers);
router.put('/:id/role', auth, role(['SuperAdmin']), updateUserRole);

export default router;
