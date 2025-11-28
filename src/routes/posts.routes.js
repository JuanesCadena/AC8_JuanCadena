import { Router } from 'express';
import { addPost, listPosts, readPost } from '../controllers/posts.controller.js';

const router = Router();

router.get('/', listPosts);
router.get('/:id', readPost);
router.post('/', addPost);

export default router;
