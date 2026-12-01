import Product from "../models/product.model.js";
import { processAndSaveFile, deleteFile } from "../config/upload.config.js";
import mongoose from "mongoose";

export const addProduct = async (req, res) => {
    try {
        if (!req.files?.length) {
            return res.status(400).json({ error: "At least one product image is required." });
        }

        const savedFiles = await Promise.all(
            req.files.map((file) =>
                processAndSaveFile(file.buffer, file.originalname)
            )
        );


        let parsedColors = [];
        let parsedSizes = [];
        try {
            parsedColors = typeof req.body.colors === "string" ? JSON.parse(req.body.colors) : (req.body.colors || []);
        } catch (_) {
            parsedColors = [];
        }
        try {
            parsedSizes = typeof req.body.sizes === "string" ? JSON.parse(req.body.sizes) : (req.body.sizes || []);
        } catch (_) {
            parsedSizes = [];
        }

        const product = await Product.create({
            product_name: req.body.product_name,
            price: Number(req.body.price),
            stock: req.body.stock !== undefined ? Number(req.body.stock) : 0,
            description: req.body.description || "",
            category: req.body.category,
            colors: parsedColors,
            sizes: parsedSizes,
            image: savedFiles.map((savedFile) => ({
                url: `/api/uploads/${encodeURIComponent(savedFile.fileName)}`
            }))
        });

        return res.status(201).json({
            success: true,
            data: product,
            message: "Product created successfully"
        });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};


export const productList = async (req, res) => {

    try {
        const productList = await Product.find({})
        res.status(200).json({
            data: productList,
            message: "Fetch all products"
        })

    } catch (e) {
        res.status(400).json({
            message: "Error to fetch"
        })
    }
}

export const productQuery = async (req, res) => {
    const slug = req.params.slug;

    try {
        if (mongoose.Types.ObjectId.isValid(slug)) {
            const singleProduct = await Product.findById(slug);
            if (singleProduct) {
                return res.status(200).json({
                    data: singleProduct,
                    message: "Product fetched successfully"
                });
            }
        }

        const productList = await Product.find({ category: slug.toLowerCase() });
        return res.status(200).json({
            data: productList,
            message: "Fetch products by category"
        });

    } catch (e) {
        return res.status(400).json({
            message: "Error fetching product",
            error: e.message
        });
    }
};


export const deleteProduct = async (req, res) => {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID format."
        });
    }
    try {
        const deleteData = await Product.findByIdAndDelete(id);

        if (!deleteData) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found or Already Deleted"
            });
        }

        if (Array.isArray(deleteData.image) && deleteData.image.length > 0) {
            await Promise.allSettled(
                deleteData.image.map((item) => {
                    const imageUrl = typeof item === "string" ? item : item?.url;
                    return deleteFile(imageUrl);
                })
            );
        }

        return res.status(200).json({
            success: true,
            message: "Successfully Deleted",
            data: deleteData
        });

    } catch (error) {
        console.error("Error deleting product:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Issue in Backend",
            error: error.message
        });
    }
};