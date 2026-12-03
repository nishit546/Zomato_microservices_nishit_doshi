const Payment = require("../models/Payment.js")
const createPayment = async(paymentData) => {
    const {userId,orderId,amount,paymentMethod} = paymentData;
    const existingPayment = await Payment.findOne({orderId});
    if(existingPayment){
        throw new Error("Payment already exists for this order");
    }
    const payment = await Payment.create({
        userId,
        orderId,
        amount,
        paymentMethod,
        status : "PENDING"

    })
    return payment;
}
const getPaymentById = async(paymentId) => {
const payment = await Payment.findById(paymentId);
if(!payment){
    throw new Error("Payment not found");
}
return payment;
}
const getUserPayments = async(userId) => {
    return await Payment.find({userId}).sort({createdAt:-1});
}
const updatePaymentStatus = async(paymentId,status) => {
    const allowedStatuses = ["SUCCESS","FAILED","REFUNDED"];
    if(!allowedStatuses.includes(status)){
        throw new Error("Invalid payment status")
    }
    const payment = await Payment.findById(paymentId);
    if(!payment){
        throw new Error("Payment not found");
    }
    payment.status = status;
    await payment.save();
    return payment;
}
module.exports = {createPayment,getPaymentById,getUserPayments,updatePaymentStatus}