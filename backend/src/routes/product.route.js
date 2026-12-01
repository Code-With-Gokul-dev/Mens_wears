import express from "express";
import { addProduct, deleteProduct, productList, productQuery } from "../controllers/product.controller.js";
import { memoryUpload } from "../config/upload.config.js";
import auth from "../middlewares/auth.middleware.js";

export const productRoute = express.Router();

productRoute.post("/", auth, memoryUpload.array("image", 30), addProduct);
productRoute.get("/", productList);
productRoute.get("/:slug", productQuery);
productRoute.delete("/:id", auth, deleteProduct);