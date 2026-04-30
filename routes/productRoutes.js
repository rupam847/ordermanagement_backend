const router = require('express').Router();
const { getProducts, getProduct, createProduct } = require('../controllers/productController');

router.route('/').get(getProducts);
router.route('/').post(createProduct);
router.route('/:id').get(getProduct);

module.exports = router;