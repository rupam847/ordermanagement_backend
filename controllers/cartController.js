const Cart = require('../models/Cart');

const getCart = async (req, res) => {
    try {
        const cart = await Cart.find({ user: req.user.id }).populate('product');
        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

const addToCart = async (req, res) => {
    try {
        // check product exists in cart
        const existingCartItem = await Cart.findOne({ user: req.user.id, product: req.body.product });
        if (existingCartItem) {
            return res.status(400).json({ success: false, error: 'Product already exists in cart' });
        }
        req.body.user = req.user.id;
        const cart = await Cart.create(req.body);
        res.status(201).json({ success: true, data: cart });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

const updateCart = async (req, res) => {
    try {
        const cart = await Cart.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

const deleteCart = async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

module.exports = { getCart, addToCart, updateCart, deleteCart };