import mongoose from "mongoose";

const OTPSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    otp: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        index: {
            expires: 0
        } // TTL index - auto-delete when expiresAt is reached
    },
}, {
    timestamps: true
});

export default mongoose.models.OTP ||
    mongoose.model("OTP", OTPSchema);