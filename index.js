const express = require("express");
const app = express();

app.use(express.json());

require("dotenv").config();
const port = process.env.port;

const Inventory = require("./routes/InventoryRoutes");
app.use(Inventory);

app.listen(port, () => {
  console.log(`server-${port}`);
});
