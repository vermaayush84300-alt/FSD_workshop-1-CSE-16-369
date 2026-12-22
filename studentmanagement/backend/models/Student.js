import mongoose from "mongoose";

export const BRANCHES = ["CSE", "CS", "IT", "ECE"];

const studentSchema = new mongoose.Schema(
    {
        // Student ID chosen by the user (the frontend uses this as the key)
        id: {
            type: Number,
            required: [true, "Student ID is required."],
            unique: true,
            min: [1, "Student ID must be a positive number."],
            validate: {
                validator: Number.isInteger,
                message: "Student ID must be a whole number."
            }
        },
        name: {
            type: String,
            required: [true, "Name is required."],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required."],
            trim: true,
            lowercase: true,
            unique: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email."]
        },
        branch: {
            type: String,
            enum: { values: BRANCHES, message: "Select a valid branch." },
            default: "CSE"
        },
        semester: {
            type: Number,
            required: [true, "Semester is required."],
            min: [1, "Semester must be from 1 to 8."],
            max: [8, "Semester must be from 1 to 8."]
        },
        mobile: {
            type: String,
            required: [true, "Mobile number is required."],
            match: [/^\d{10}$/, "Mobile must contain exactly 10 digits."]
        }
    },
    {
        timestamps: true,
        id: false, // we define our own numeric "id" field
        toJSON: {
            transform: (_doc, ret) => {
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    }
);

export default mongoose.model("Student", studentSchema);
