import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";
import { connectRedis } from "./utils/redisClient.js";

dotenv.config({
    path: "./.env",
});

const startServer = async () => {
    try {
        await connectDB();
        await connectRedis();

        app.listen(process.env.PORT || 8000, () => {
            console.log(` Server is running at port : ${process.env.PORT || 8000}`);
        });

    } catch (err) {
        console.log("Server startup failed !!! ", err);
        process.exit(1);
    }
};

startServer();