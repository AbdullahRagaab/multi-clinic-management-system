import settingsModel from "../models/settingsModel.js";

// public: what the storefront needs to render prices
export const getPublicSettings = async (req, res) => {
    try {
        const doc = await settingsModel.findOne({ key: "clinic" });
        res.json({ success: true, settings: { currency: doc ? doc.currency : "EGP" } });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// admin only: update clinic-wide settings
export const updateSettings = async (req, res) => {
    try {
        const { currency } = req.body;
        if (typeof currency !== "string" || currency.trim().length === 0 || currency.trim().length > 12) {
            return res.json({ success: false, message: "Invalid currency" });
        }
        const doc = await settingsModel.findOneAndUpdate(
            { key: "clinic" },
            { currency: currency.trim() },
            { new: true, upsert: true }
        );
        res.json({ success: true, settings: { currency: doc.currency } });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
