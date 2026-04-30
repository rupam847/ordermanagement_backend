const router = require("express").Router();
const { createOrder, getOrders, getOrder, updateOrder, deleteOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").post(protect, createOrder);
router.route("/").get(protect, getOrders);
router.route("/:id").get(protect, getOrder);
router.route("/:id").put(protect, updateOrder);
router.route("/:id").delete(protect, deleteOrder);

module.exports = router;