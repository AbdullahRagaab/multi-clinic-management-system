import mongoose from "mongoose";

const bookedSlotSchema = new mongoose.Schema(
    {
        doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "doctor", required: true },
        branchId: { type: mongoose.Schema.Types.ObjectId, ref: "branch", required: true },
        slotDate: { type: String, required: true },
        slotTime: { type: String, required: true },
        appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "appointment", required: true },
        isBlocked: { type: Boolean, default: true },
    },
    { timestamps: true }
);

// indexes for the most common lookups
bookedSlotSchema.index({ doctorId: 1, slotDate: 1, slotTime: 1 });
bookedSlotSchema.index({ appointmentId: 1 });

const BookedSlotModel =
    mongoose.models.bookedSlot ||
    mongoose.model("bookedSlot", bookedSlotSchema);

export default BookedSlotModel;
