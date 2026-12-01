import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
    product_name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
    },
    stock: {
        type: Number,
        default: 0,
        min: 0
    },
    description: {
        type: String,
        default: ""
    },
    category: {
        type: String,
        enum: ["shirt", "t-shirt", "pant"],
        required: true

    },
    colors: {
        type: [{
            color: String,
            colorHex: String
        }],

    },
    sizes: {
        type: [String],
        enum: ["S",
            "M",
            "L",
            "XL",
            "2XL",
            "3XL",
            "4XL",
            "28",
            "30",
            "32",
            "34",
            "36",
            "38",
            "40",
            "42"],
        required: true

    },
    image: {
        type: [{
            url: {
                type: String,
                required: true,
                trim: true
            }
        }],
        required: true,
        validate: {
            validator: (images) => images.length > 0,
            message: "At least one product image is required."
        }
    }


});

const Product = mongoose.model("Product", productSchema)
export default Product;