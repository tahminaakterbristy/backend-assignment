
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import type { Application, Request, Response } from "express";
import authRoutes from "./modules/auth.route";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());





app.use("/api/auth", authRoutes);




app.get("/", (req: Request , res: Response) => {
  res.send("DevPulse API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});