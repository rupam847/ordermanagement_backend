const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
    try {
        const cart = await Cart.find({ user: req.user.id });
        if (!cart) {
            return res.status(404).json({ success: false, error: 'Cart not found' });
        }
        const cartItem = await Cart.aggregate([
            { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
            {
                $lookup: {
                    from: 'products',
                    localField: 'product',
                    foreignField: '_id',
                    as: 'product',
                }
            },
            { $unwind: '$product' },
        ]);

        const orderId = `ORD-${Date.now()}`;
        const products = cartItem.map((item, index) => {
            let total = item.quantity * item.product.price;
            total = total.toFixed(2);
            return {
                user: req.user.id,
                orderId: orderId + `${index + 1}`,
                product: item.product._id,
                quantity: item.quantity,
                amount: item.product.price,
                totalAmount: total,
                address: req.body.address,
            };
        });

        const order = await Order.insertMany(products);
        await Cart.deleteMany({ user: req.user.id });
        res.status(201).json({ success: true, data: order });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).populate('product');
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('product');
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private
const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Private
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

module.exports = { createOrder, getOrders, getOrder, updateOrder, deleteOrder };