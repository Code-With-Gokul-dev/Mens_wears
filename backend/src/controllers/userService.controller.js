
import User from "../models/user.model.js";

export const userProfileUpdate = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { firstName, lastName, address } = req.body;
        const updateData = {};

        if (firstName || lastName) {
            updateData["profile.firstName"] = firstName;
            updateData["profile.lastName"] = lastName;
        }

        if (address) {
            updateData.address = address;
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true, select: "-password" }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            message: "Profile updated successfully",
            data: updatedUser
        });
    } catch (error) {
        console.error("Profile update error:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

export default userProfileUpdate;