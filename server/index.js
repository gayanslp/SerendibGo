import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import tourismRoutes from "./routes/tourismRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "CeylonAccess API is running" });
});

app.use("/api", tourismRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));