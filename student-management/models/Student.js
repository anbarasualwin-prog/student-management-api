import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: [true,  "Student name is required"],
            trim: true,
            minlength: [3, "Name must contain at least 3 characters"]
        },
        email:{
            type: String,
            required: [true, "Email is Required"],
            unique: true,
            lowercase: true,
            trim:true,
            match: [
                /^\S+@\S+\.\S+$/,
                "Please enter a valid email"
            ]
        },
        age:{
            type:String,
            required: true,
            min: 18
        },
        department:{
            type: String,
            required: true,
        },
        year:{
            type: Number,
            required: true,
            min: 1,
            max:4
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;