import { Router } from 'express';
import db from '../db.js';
import { asyncRoute, httpError } from '../lib.js';

const router = Router();

router.post('/', asyncRoute(async (req, res) => {
  const { customer_name, items, total } = req.body || {};
  const name = typeof customer_name === 'string' ? customer_name.trim() : '';
  if (!name || name.length > 120) throw httpError(400, 'Enter a valid customer name.');
  if (!Array.isArray(items) || !items.length || items.length > 100) {
    throw httpError(400, 'Select between 1 and 100 dishes.');
  }
  const ids = items.map((item) => item?.dish_id);
  if (ids.some((id) => 
    !Number.isInteger(id) || id < 1 || id > 4294967295) || new Set(ids).size !== ids.length) {
    throw httpError(400, 'Invalid or duplicate dishes.');a
  }
  if (!Number.isSafeInteger(total) || total < 0) throw httpError(400, 'Invalid order total.');

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const placeholders = ids.map(() => '?').join(',');
    // Lock the chosen dishes until the order has been saved.
    const [dishes] = await connection.execute(
      `SELECT id, name, price, available FROM dishes 
      WHERE id IN (${placeholders}) FOR UPDATE`, ids
    );
    if (dishes.length !== ids.length || dishes.some((dish) => !dish.available)) {
      throw httpError(409, 'A dish is no longer available. Refresh the menu and update your cart.');
    }
    // Never trust the price sent by a browser. Use database prices.
    const actualTotal = dishes.reduce((sum, dish) => sum + Number(dish.price), 0);
    if (actualTotal !== total) {
      throw httpError(409, 'Menu prices changed. Refresh the menu and add your dishes again.');
    }
    const [result] = await connection.execute(
      'INSERT INTO orders (customer_name, total) VALUES (?, ?)', [name, actualTotal]
    );
    const orderId = result.insertId;
    for (const dish of dishes) {
      await connection.execute(
        'INSERT INTO order_items (order_id, dish_id, dish_name, price) VALUES (?, ?, ?, ?)',
        [orderId, dish.id, dish.name, dish.price]
      );
    }
    await connection.commit();
    res.status(201).json({ orderId, total: actualTotal, message: `Order #${orderId} placed!` });
  } catch (error) {
    try { await connection.rollback(); } catch (rollbackError) { console.error(rollbackError.message); }
    throw error;
  } finally {
    connection.release();
  }
}));

// Read saved dish snapshots, even after a dish is deleted.
router.get('/', asyncRoute(async (req, res) => {
  const [rows] = await db.query(`
    SELECT o.id, o.customer_name, o.total, o.created_at, o.status,
           oi.id AS item_id, oi.dish_id, oi.dish_name, oi.price
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    ORDER BY o.created_at DESC, o.id DESC, oi.id ASC
  `);
  const orders = new Map();
  for (const row of rows) {
    if (!orders.has(row.id)) orders.set(row.id, { id: row.id, customer_name: row.customer_name,
      total: row.total, created_at: row.created_at, status: row.status, items: [] });
    if (row.item_id != null) orders.get(row.id).items.push({
      id: row.item_id, dish_id: row.dish_id, dish_name: row.dish_name, price: row.price
    });
  }
  res.json([...orders.values()]);
}));
router.put('/:id/status', asyncRoute(async (req, res) => {
  const id = Number(req.params.id);
  const status = req.body?.status;
  if (!Number.isInteger(id) || id < 1 || id > 4294967295) throw httpError(404, 'Order not found.');
  if (!['pending', 'delivered'].includes(status)) throw httpError(400, 'Invalid order status.');
  const [result] = await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
  if (!result.affectedRows) {
    const [rows] = await db.execute('SELECT id FROM orders WHERE id = ?', [id]);
    if (!rows.length) throw httpError(404, 'Order not found.');
  }
  res.json({ message: 'Order status updated.' });
}));
export default router;
