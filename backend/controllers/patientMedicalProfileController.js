import PatientMedicalProfileModel from "../models/PatientMedicalProfileModel.js";

// upsertMedicalProfile - creates or updates a patient's medical profile (doctor only)
export const upsertMedicalProfile = async (req, res) => {
    try {
        const { patientId } = req.params;
        const {
            bloodGroup,
            allergies,
            currentMedications,
            chronicConditions,
            previousEyeSurgery,
            familyEyeHistory,
            emergencyContact,
            generalNotes,
        } = req.body;

        const updateData = {};
        if (bloodGroup !== undefined) updateData.bloodGroup = bloodGroup;
        if (allergies !== undefined) updateData.allergies = allergies;
        if (currentMedications !== undefined) updateData.currentMedications = currentMedications;
        if (chronicConditions !== undefined) updateData.chronicConditions = chronicConditions;
        if (previousEyeSurgery !== undefined) updateData.previousEyeSurgery = previousEyeSurgery;
        if (familyEyeHistory !== undefined) updateData.familyEyeHistory = familyEyeHistory;
        if (emergencyContact !== undefined) updateData.emergencyContact = emergencyContact;
        if (generalNotes !== undefined) updateData.generalNotes = generalNotes;

        const profile = await PatientMedicalProfileModel.findOneAndUpdate(
            { patientId },
            { $set: updateData },
            { new: true, upsert: true, runValidators: true }
        );

        res.json({
            success: true,
            message: "Medical profile updated successfully",
            profile,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// getMedicalProfile - retrieves medical profile for a patientId (doctor or receptionist)
export const getMedicalProfile = async (req, res) => {
    try {
        const { patientId } = req.params;

        const profile = await PatientMedicalProfileModel.findOne({ patientId }).populate(
            "patientId",
            "name email phone patientId dob gender"
        );

        if (!profile) {
            return res.status(404).json({ success: false, message: "Medical profile not found" });
        }

        res.json({ success: true, profile });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// getMyMedicalProfile - patient views their own medical profile (patient only)
export const getMyMedicalProfile = async (req, res) => {
    try {
        const patientId = req.user.id;

        const profile = await PatientMedicalProfileModel.findOne({ patientId });

        res.json({
            success: true,
            profile: profile || null,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
