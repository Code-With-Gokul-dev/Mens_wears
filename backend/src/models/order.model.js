import mongoose, { Schema } from "mongoose";

const orderItemSchema = new Schema({
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    title: { type: String, required: true },
    image: { type: String },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    size: { type: String },
    color: { type: String },
});

const orderSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true },
    status: {
        type: String,
        enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
        default: "pending"
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending"
    },
    paymentId: { type: String },
    razorpayOrderId: { type: String },
    address: {
        name: String,
        email: String,
        phone: String,
        street: String,
        city: String,
        state: String,
        pincode: String,
    },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
