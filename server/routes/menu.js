import { Router } from 'express';
import db from '../db.js';
import { asyncRoute, httpError } from '../lib.js';

const router = Router();

router.get('/', asyncRoute(async (req, res) => {
  const [dishes] = await db.query('SELECT * FROM dishes ORDER BY id');
  res.json(dishes);
}));

router.get('/:id', asyncRoute(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 4294967295) {
    throw httpError(404, 'Dish not found.');
  }
  const [rows] = await db.execute('SELECT * FROM dishes WHERE id = ?', [id]);
  if (!rows.length) throw httpError(404, 'Dish not found.');
  res.json(rows[0]);
}));

// Validate fields for create and edit. Prices are whole rupees.
function dishInput(body) {
  const { name, category, price, available = true, description = '' } = body || {};
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 120 ||
      typeof category !== 'string' || !category.trim() || category.trim().length > 60) {
    throw httpError(400, 'Enter a valid dish name and category.');
  }
  if (!Number.isSafeInteger(price) || price < 1 || price > 10000000) {
    throw httpError(400, 'Price must be a whole rupee amount between 1 and 10,000,000.');
  }
  if (typeof available !== 'boolean' || typeof description !== 'string' || description.length > 255) {
    throw httpError(400, 'Invalid availability or description.');
  }
  return [name.trim(), category.trim(), price, available ? 1 : 0, description.trim()];
}
function dishId(raw) {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1 || id > 4294967295) throw httpError(404, 'Dish not found.');
  return id;
}
router.post('/', asyncRoute(async (req, res) => {
  const [result] = await db.execute('INSERT INTO dishes (name, category, price, available, description) VALUES (?, ?, ?, ?, ?)', dishInput(req.body));
  res.status(201).json({ id: result.insertId, message: 'Dish added.' });
}));
router.put('/:id', asyncRoute(async (req, res) => {
  const id = dishId(req.params.id);
  const [result] = await db.execute('UPDATE dishes SET name = ?, category = ?, price = ?, available = ?, description = ? WHERE id = ?', [...dishInput(req.body), id]);
  if (!result.affectedRows) {
    const [rows] = await db.execute('SELECT id FROM dishes WHERE id = ?', [id]);
    if (!rows.length) throw httpError(404, 'Dish not found.');
  }
  res.json({ message: 'Dish updated.' });
}));
router.delete('/:id', asyncRoute(async (req, res) => {
  const [result] = await db.execute('DELETE FROM dishes WHERE id = ?', [dishId(req.params.id)]);
  if (!result.affectedRows) throw httpError(404, 'Dish not found.');
  res.json({ message: 'Dish deleted.' });
}));
export default router;
