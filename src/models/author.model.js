import { pool } from '../db.js';

export async function getAllAuthors() {
  const [rows] = await pool.query('SELECT * FROM authors ORDER BY id DESC');
  return rows;
}

export async function getAuthorById(id) {
  const [rows] = await pool.query('SELECT * FROM authors WHERE id = ?', [id]);
  return rows[0] || null;
}

export async function createAuthor({ name, email, image }) {
  const [result] = await pool.query(
    'INSERT INTO authors (name, email, image) VALUES (?, ?, ?)', [name, email, image || null]
  );
  return { id: result.insertId, name, email, image: image || null };
}
