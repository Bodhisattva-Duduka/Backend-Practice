import express from "express";
import { connectDatabase } from "./config/database";
import "dotenv/config";
import { Request, Response } from "express";


const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());
connectDatabase();

app.get("/", (_req, res) => {
  res.json({ message: "API is running" });
});

app.post("/echo", (req, res) => {
  const obj = { received: req.query.text };

  console.log("OBJ:", obj);

  res.status(201).json(obj);
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
