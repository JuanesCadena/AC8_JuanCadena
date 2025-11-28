import { createAuthor, getAllAuthors, getAuthorById } from '../models/author.model.js';
import { getPostsByAuthorId } from '../models/post.model.js';

export async function listAuthors(_req, res, next) {
  try {
    const authors = await getAllAuthors();
    res.json(authors);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

export async function readAuthor(req, res, next) {
  try 
  {
    const author = await getAuthorById(req.params.id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.json(author);
  } 
  catch (e) 
  { 
    next(e); 
  }
}

export async function addAuthor(req, res, next) {
  try 
  {
    const { name, email, image } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    const created = await createAuthor({ name, email, image });
    res.status(201).json(created);
  } 
  catch (e) 
  {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'email already exists' });
    next(e);
  }
}

export async function listPostsByAuthor(req, res, next) {
  try 
  {
    const authorId = req.params.id;
    const author = await getAuthorById(authorId);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    const posts = await getPostsByAuthorId(authorId);
    res.json({ author, posts });
  } 
  catch (e) 
  { 
    next(e); 
  }
}
