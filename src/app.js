import express from 'express';
import dotenv from 'dotenv';
import authorsRouter from './routes/authors.routes.js';
import postsRouter from './routes/posts.routes.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/authors', authorsRouter);
app.use('/api/posts', postsRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
