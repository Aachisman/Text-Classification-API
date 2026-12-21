import express from "express";
import classifyRoutes from "./routes/classifyRoutes.js";

const app = express();
app.use(express.json());

app.use("/api", classifyRoutes);

export default app;