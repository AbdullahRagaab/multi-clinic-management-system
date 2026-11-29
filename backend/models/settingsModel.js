import mongoose from "mongoose";

// Singleton clinic settings (one document, key "clinic")
const settingsSchema = new mongoose.Schema({
    key: { type: String, unique: true, default: "clinic" },
    currency: { type: String, default: "EGP", maxlength: 12 },
});

const settingsModel = mongoose.models.settings || mongoose.model("settings", settingsSchema);
export default settingsModel;
