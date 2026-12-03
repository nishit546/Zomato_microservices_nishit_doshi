const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware.js");
const paymentController = require("../controllers/paymentController.js");

router.use(authMiddleware);

router.post("/", paymentController.createPayment);
router.get("/user/:userId", paymentController.getUserPayments);
router.get("/:paymentId", paymentController.getPaymentById);
router.patch("/:paymentId/status", paymentController.updatePaymentStatus);

module.exports = router;
