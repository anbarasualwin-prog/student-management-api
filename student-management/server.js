import "dotenv/config"
import express from "express";
import connectDB from "./config/db.js";
import studentRouters from "./routes/studentRoutes.js"
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());

app.use("/api/students", studentRouters);

app.use(errorMiddleware);

const startServer = async () => {
    try{
        await connectDB();

        app.listen(process.env.PORT,()=>{
            console.log(`Server is running on Port ${process.env.PORT}`);

        });

    } catch(error){
        console.log("Server Setup Failed", error.message);
        process.exit(1);
    }
};

startServer();
