import mongoose from "mongoose";
import "../utils/loadEnv.js";
import dns from "node:dns/promises";

if (process.env.CUSTOM_DNS) {
    try {
        dns.setServers([process.env.CUSTOM_DNS]);
    } catch (err) {
        console.warn("Failed to set custom DNS:", err.message);
    }
}

const dbConnection = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_CONNECTION_STRING, {
            dbName: process.env.DB_NAME || "user"
        });
        console.log("Database connected successfully");
        return conn;
    } catch (e) {
        console.error("Database connection error:", e.message);
    }
};

dbConnection();

export default dbConnection;