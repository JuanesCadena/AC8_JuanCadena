import { Router } from 'express';
import { addAuthor, listAuthors, readAuthor, listPostsByAuthor } from '../controllers/authors.controller.js';

const router = Router();

router.get('/', listAuthors);
router.get('/:id', readAuthor);
router.post('/', addAuthor);

router.get('/:id/posts', listPostsByAuthor);

export default router;
