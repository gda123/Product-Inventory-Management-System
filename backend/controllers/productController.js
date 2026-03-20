const Product = require('../models/productModel');

exports.getAllProducts = async (req, res, next) => {
  try {
    const { search, category, sortBy, order, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { products, total } = await Product.getAll({
      search,
      category,
      sortBy,
      order,
      offset,
      limit
    });

    res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const id = await Product.create(req.body);
    const newProduct = await Product.getById(id);
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    await Product.update(req.params.id, req.body);
    const updatedProduct = await Product.getById(req.params.id);
    res.json({ success: true, data: updatedProduct });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    await Product.delete(req.params.id);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
