import { Router } from 'express';
import { getMe, getUser, follow, unfollow, search } from '../controllers/user.controller.js';

const router = Router();

router.get('/me', getMe);
router.get('/search', search);
router.get('/:id', getUser);
router.post('/:id/follow', follow);
router.post('/:id/unfollow', unfollow);

export default router;
