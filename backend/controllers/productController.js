import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE_PATH = path.join(__dirname, '../data/products.json');

// Helper function to read products from JSON file
const readProductsFile = async () => {
  try {
    const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    throw new Error('Failed to read products file');
  }
};

// Helper function to write products to JSON file
const writeProductsFile = async (products) => {
  try {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(products, null, 2), 'utf-8');
  } catch (error) {
    throw new Error('Failed to write products file');
  }
};

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const products = await readProductsFile();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch products',
      error: error.message,
    });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Validate numeric ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: 'Invalid product ID format. ID must be a number.',
      });
    }

    const products = await readProductsFile();
    const product = products.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({
      message: 'Server error retrieving product',
      error: error.message,
    });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Public
export const createProduct = async (req, res) => {
  try {
    const { name, category, price, rating } = req.body;
    const errors = [];

    // Validation
    if (name === undefined || typeof name !== 'string' || name.trim() === '') {
      errors.push('Name is required and must be a non-empty string');
    }
    if (category === undefined || typeof category !== 'string' || category.trim() === '') {
      errors.push('Category is required and must be a non-empty string');
    }
    if (price === undefined || typeof price !== 'number' || price < 0) {
      errors.push('Price is required and must be a number greater than or equal to 0');
    }
    if (rating === undefined || typeof rating !== 'number' || rating < 0 || rating > 5) {
      errors.push('Rating is required and must be a number between 0 and 5');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', '),
      });
    }

    const products = await readProductsFile();

    // Generate new numeric ID
    const maxId = products.length > 0 ? Math.max(...products.map((p) => p.id)) : 0;
    const newId = maxId + 1;

    const newProduct = {
      id: newId,
      name: name.trim(),
      category: category.trim(),
      price,
      rating,
    };

    products.push(newProduct);
    await writeProductsFile(products);

    return res.status(201).json(newProduct);
  } catch (error) {
    return res.status(500).json({
      message: 'Server error creating product',
      error: error.message,
    });
  }
};

// @desc    Update a product
// @route   PATCH /api/products/:id
// @access  Public
export const updateProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Validate numeric ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: 'Invalid product ID format. ID must be a number.',
      });
    }

    const products = await readProductsFile();
    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const existingProduct = products[productIndex];
    const { name, category, price, rating } = req.body;
    const errors = [];

    // Validation for updated fields
    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
      errors.push('Name must be a non-empty string');
    }
    if (category !== undefined && (typeof category !== 'string' || category.trim() === '')) {
      errors.push('Category must be a non-empty string');
    }
    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
      errors.push('Price must be a number greater than or equal to 0');
    }
    if (rating !== undefined && (typeof rating !== 'number' || rating < 0 || rating > 5)) {
      errors.push('Rating must be a number between 0 and 5');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', '),
      });
    }

    // Update product fields
    const updatedProduct = {
      ...existingProduct,
      ...(name !== undefined && { name: name.trim() }),
      ...(category !== undefined && { category: category.trim() }),
      ...(price !== undefined && { price }),
      ...(rating !== undefined && { rating }),
    };

    products[productIndex] = updatedProduct;
    await writeProductsFile(products);

    return res.status(200).json(updatedProduct);
  } catch (error) {
    return res.status(500).json({
      message: 'Server error updating product',
      error: error.message,
    });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Public
export const deleteProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Validate numeric ID
    if (isNaN(id)) {
      return res.status(400).json({
        message: 'Invalid product ID format. ID must be a number.',
      });
    }

    const products = await readProductsFile();
    const productExists = products.some((p) => p.id === id);

    if (!productExists) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const filteredProducts = products.filter((p) => p.id !== id);
    await writeProductsFile(filteredProducts);

    return res.status(200).json({
      message: 'Product deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Server error deleting product',
      error: error.message,
    });
  }
};
