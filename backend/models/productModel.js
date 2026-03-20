const db = require('../config/db');

const Product = {
  async getAll({ search, category, sortBy, order, offset, limit }) {
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }

    if (category && category !== 'All') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (sortBy) {
      query += ` ORDER BY ${sortBy} ${order === 'DESC' ? 'DESC' : 'ASC'}`;
    } else {
      query += ' ORDER BY created_at DESC';
    }

    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.query(query, params);
    
    // Count total for pagination
    let countQuery = 'SELECT COUNT(*) as total FROM products WHERE 1=1';
    const countParams = [];
    if (search) {
      countQuery += ' AND name LIKE ?';
      countParams.push(`%${search}%`);
    }
    if (category && category !== 'All') {
      countQuery += ' AND category = ?';
      countParams.push(category);
    }
    const [[{ total }]] = await db.query(countQuery, countParams);

    return { products: rows, total };
  },

  async getById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  },

  async create(productData) {
    const { name, category, price, quantity, description } = productData;
    const [result] = await db.query(
      'INSERT INTO products (name, category, price, quantity, description) VALUES (?, ?, ?, ?, ?)',
      [name, category, price, quantity, description]
    );
    return result.insertId;
  },

  async update(id, productData) {
    const { name, category, price, quantity, description } = productData;
    await db.query(
      'UPDATE products SET name = ?, category = ?, price = ?, quantity = ?, description = ? WHERE id = ?',
      [name, category, price, quantity, description, id]
    );
    return true;
  },

  async delete(id) {
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    return true;
  }
};

module.exports = Product;
