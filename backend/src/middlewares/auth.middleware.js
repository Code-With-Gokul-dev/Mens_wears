import jwt from "jsonwebtoken";


export const auth = (req, res, next) => {
    // Get the token in header
    const authHeader = req.headers.Authorization || req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    // Access the token in cookies
    const cookieToken = req.cookies?.auth_token;

    const token = bearerToken || cookieToken;

    // validate the token exists
    if (!token) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        });
    }

    try {
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = verifyToken;
        next();
    } catch (e) {
        return res.status(403).json({
            message: "Invalid or expired token."
        });
    }
};

export const adminOnly = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            message: "Forbidden: Admin privileges required."
        });
    }
    next();
};

export default auth;