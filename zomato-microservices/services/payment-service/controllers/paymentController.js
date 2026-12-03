const paymentService = require("../services/paymentService.js");

const createPayment = async (req, res) => {
    try {
        const payment = await paymentService.createPayment(req.body);
        res.status(201).json({
            success: true,
            message: "Payment created successfully",
            payment,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const getPaymentById = async (req, res) => {
    try {
        const payment = await paymentService.getPaymentById(req.params.paymentId);
        res.status(200).json({
            success: true,
            message: "Payment fetched successfully",
            payment,
        });
    } catch (error) {
        const statusCode = error.message === "Payment not found" ? 404 : 400;
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

const getUserPayments = async (req, res) => {
    try {
        const payments = await paymentService.getUserPayments(req.params.userId);
        res.status(200).json({
            success: true,
            message: "Payments fetched successfully",
            payments,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const updatePaymentStatus = async (req, res) => {
    try {
        const payment = await paymentService.updatePaymentStatus(req.params.paymentId, req.body.status);
        res.status(200).json({
            success: true,
            message: "Payment status updated",
            payment,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { createPayment, getPaymentById, getUserPayments, updatePaymentStatus };
