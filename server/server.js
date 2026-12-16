import cors from "cors";
import express from "express";
import "dotenv/config";

import connectDB from "./config/mongodb.js";
import userRouter from "./routes/user.routes.js";
import imageRouter from "./routes/image.routes.js";

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());

app.use(async (req, res, next) => {
try {
await connectDB();
    next();
} catch (error) {
console.error("Database connection error:", error);
res.status(500).json({
success: false,
message: "Database connection failed",
});
}
});

app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);

app.get("/", (req, res) => {
    res.send("API Working");
});

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
    console.log("Server listening on PORT: " + PORT);
});
}

export default app;
