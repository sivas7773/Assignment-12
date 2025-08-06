const express = require("express");
const router = express.Router();

const { getInventory,CreateInventory } = require("../controller/InventoryController");

router.get("/inventory", getInventory);
router.post("/inventory/add",CreateInventory);
module.exports = router;
