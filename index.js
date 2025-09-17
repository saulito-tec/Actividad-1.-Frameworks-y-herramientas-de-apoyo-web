const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/hello/get", (req, res) => {
  res.send("Hello, World!");
});

app.post("/hello", (req, res) => {
  res.send("Created item");
});

app.put("/hello/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Updated item with id: ${id}`);
});

app.delete("/hello/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Deleted item with id: ${id}`);
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});