import { Router } from 'express';
import { create, getById, like, unlike, comment, feed, listByUser } from '../controllers/post.controller.js';

const router = Router();

router.get('/feed', feed);
router.get('/user/:id', listByUser);
router.post('/', create);
router.get('/:id', getById);
router.post('/:id/like', like);
router.post('/:id/unlike', unlike);
router.post('/:id/comment', comment);

export default router;
