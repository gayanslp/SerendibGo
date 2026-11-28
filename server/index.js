import cors from "cors";
import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Ceylon Tours server is running" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
