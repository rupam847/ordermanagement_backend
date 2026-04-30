const router = require('express').Router();
const { getCart, addToCart, updateCart, deleteCart } = require('../controllers/cartController');
const { protect } = require("../middleware/authMiddleware");

router.route('/').get(protect, getCart);
router.route('/').post(protect, addToCart);
router.route('/:id').put(protect, updateCart);
router.route('/:id').delete(protect, deleteCart);

module.exports = router;