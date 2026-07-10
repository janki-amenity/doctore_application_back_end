const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    clinicId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Clinic",
    },
    patientId: {
        type: String,
        unique: true,
        trim: true,
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    middleName: {
        type: String,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
    },
    dob: {
        type: Date,
    },
    age: {
        type: Number,
    },
    mobile: {
        type: String,
        required: true,
        trim: true,
    },
    alternateMobile: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        lowercase: true,
        trim: true,
    },
    address: {
        type: String,
    },
    bloodGroup: {
        type: String,
        enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    allergies: [{
        type: String,
    }],
    chronicDiseases: [{
        type: String,
    }],
    emergencyContact: {
        name: { type: String },
        relation: { type: String },
        phone: { type: String },
    },
    identity: {
        type: { type: String },
        number: { type: String },
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    deletedAt: {
        type: Date,
        default: null,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model("Patient", patientSchema);