import express from "express";
import auth, { adminOnly } from "../middlewares/auth.middleware.js";
import {
    createOrder,
    getAllOrders,
    getMyOrders,
    updateOrderStatus,
    getOrderStats,
} from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", auth, createOrder);
router.get("/my", auth, getMyOrders);
router.get("/", auth, adminOnly, getAllOrders);
router.get("/stats", auth, adminOnly, getOrderStats);
router.patch("/:id/status", auth, adminOnly, updateOrderStatus);

export default router;
