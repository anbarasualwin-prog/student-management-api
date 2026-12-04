import mongoose from "mongoose";
import Student from "./student.js";

async function addStudent(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/college");

        const newStudent = await Student.create({
            name:"Arun",
            age: 18,
            department: "ECE"
        });

        const showStudent = await Student.find();
        console.log(showStudent);
        await mongoose.disconnect();
    } catch(error){
        console.log(error.message);
    }
}

addStudent();