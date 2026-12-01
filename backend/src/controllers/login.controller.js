import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const loginController = async (req, res) => {
    const data = req.validatedBody || req.body;
    const { email, password } = data || {};

    // Verify the input 
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    try {
        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail }).lean();

        // Verify the email existing in db
        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // check password 
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const secretKey = process.env.JWT_SECRET_KEY;
        if (!secretKey) {
            return res.status(500).json({
                message: "Internal configuration error: JWT_SECRET_KEY missing"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            secretKey,
            {
                expiresIn: "7d"
            }
        );

        const isProduction = process.env.NODE_ENV === "production";

        // Send jwt token through cookies
        res.cookie("auth_token", token, {
            httpOnly: true,
            sameSite: isProduction ? "none" : "lax",
            secure: isProduction,
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        const { password: _, ...userData } = user;

        return res.status(200).json({
            message: "Login successful",
            user: userData
        });

    } catch (e) {
        console.error("Login Error:", e);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

export const logOutController = async (req, res) => {
    const isProduction = process.env.NODE_ENV === 'production';
    res.clearCookie("auth_token", {
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
        secure: isProduction,
        path: "/",
    });
    return res.status(200).json({
        message: "Logged out successfully"
    });
};