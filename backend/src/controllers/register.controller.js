import User from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const registerUser = async (req, res) => {
    let userData = req.body;
    if (typeof userData === 'string') {
        try {
            userData = JSON.parse(userData);
        } catch (e) {
            return res.status(400).json({ message: "Malformed JSON payload from client." });
        }
    }

    const { email, password, username, profile, address } = userData;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    try {
        const normalizedEmail = email.toLowerCase().trim();
        const existUser = await User.findOne({ email: normalizedEmail });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hashing the password 
        const passwordHash = bcrypt.hashSync(password, 10);
        const newUserPayload = {
            email: normalizedEmail,
            password: passwordHash,
            username: username?.trim() || normalizedEmail.split("@")[0],
            profile: profile || {},
            address: address || {},
            cart: { items: [] },
            orders: [],
            role: "user" // strictly enforce default role, prevents mass-assignment privilege escalation
        };

        const addUser = await User.create(newUserPayload);

        if (addUser) {
            const secretKey = process.env.JWT_SECRET_KEY;
            if (!secretKey) {
                return res.status(500).json({ message: "Internal configuration error: JWT_SECRET_KEY is missing" });
            }
            const token = jwt.sign(
                {
                    id: addUser._id,
                    role: addUser.role
                },
                secretKey,
                {
                    expiresIn: "7d"
                }
            );

            const isProduction = process.env.NODE_ENV === "production";
            // auth token sent to cookie via server
            res.cookie("auth_token", token, {
                httpOnly: true,
                sameSite: isProduction ? "none" : "lax",
                secure: isProduction,
                path: "/",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            return res.status(201).json({
                message: "User registered successfully",
                user: {
                    _id: addUser._id,
                    email: addUser.email,
                    username: addUser.username,
                    role: addUser.role
                }
            });
        }

    } catch (e) {
        console.error("Registration Error:", e);
        return res.status(500).json({ message: "Internal server error", error: e.message });
    }
};
