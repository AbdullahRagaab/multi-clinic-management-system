import branchModel from "../models/branchModel.js";

// getActiveBranches - returns all active branches (public)
export const getActiveBranches = async (req, res) => {
    try {
        const branches = await branchModel.find({ isActive: true });
        res.json({ success: true, branches });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
