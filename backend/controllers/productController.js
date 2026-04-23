const Product = require('../models/Product');

// @desc    Create product
// @route   POST /api/products
// @access  Private (User only)
exports.createProduct = async (req, res) => {
    try {
        const { name, price, category, description, imageUrl } = req.body;
        const product = new Product({
            name,
            price,
            category,
            description,
            imageUrl,
            createdBy: req.user._id
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all products
// @route   GET /api/products
// @access  Private (All roles)
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).populate('createdBy', 'name');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin only)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await Product.deleteOne({ _id: req.params.id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
