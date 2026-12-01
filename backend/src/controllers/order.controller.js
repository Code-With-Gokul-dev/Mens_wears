import Order from "../models/order.model.js";

// Create a new order
export const createOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { items, total, address } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: "Order must have at least one item." });
        }

        const order = await Order.create({ userId, items, total, address });
        res.status(201).json({ success: true, order });
    } catch (error) {
        console.error("createOrder error:", error);
        res.status(500).json({ success: false, message: "Failed to create order." });
    }
};

// Get all orders (admin only)
export const getAllOrders = async (req, res) => {
    try {
        const { status, page = 1, limit = 20 } = req.query;
        const filter = status ? { status } : {};
        const orders = await Order.find(filter)
            .populate("userId", "name email")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));
        const total = await Order.countDocuments(filter);
        res.json({ success: true, orders, total });
    } catch (error) {
        console.error("getAllOrders error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch orders." });
    }
};

// Get user's own orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        console.error("getMyOrders error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch your orders." });
    }
};

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, paymentStatus } = req.body;
        const update = {};
        if (status) update.status = status;
        if (paymentStatus) update.paymentStatus = paymentStatus;
        const order = await Order.findByIdAndUpdate(id, update, { new: true });
        if (!order) return res.status(404).json({ success: false, message: "Order not found." });
        res.json({ success: true, order });
    } catch (error) {
        console.error("updateOrderStatus error:", error);
        res.status(500).json({ success: false, message: "Failed to update order." });
    }
};

// Get order stats (admin only)
export const getOrderStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const totalRevenue = await Order.aggregate([
            { $match: { paymentStatus: "paid" } },
            { $group: { _id: null, total: { $sum: "$total" } } }
        ]);
        const statusCounts = await Order.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        res.json({
            success: true,
            stats: {
                totalOrders,
                totalRevenue: totalRevenue[0]?.total || 0,
                statusCounts: Object.fromEntries(statusCounts.map(s => [s._id, s.count]))
            }
        });
    } catch (error) {
        console.error("getOrderStats error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch stats." });
    }
};
