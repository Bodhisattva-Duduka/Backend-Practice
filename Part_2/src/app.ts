import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API is running" });
});

app.post("/echo", (req, res) => {
  const obj = { received: req.query.text };

  console.log("OBJ:", obj);

  res.status(201).json(obj);
});

export default app;

