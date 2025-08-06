const Inventory = require("../model/InventoryModel");

//GET method

const getInventory = (req, res) => {
  res.status(200).json(Inventory);
};

//post method

const CreateInventory = (req, res) => {
  const { name, price, Quantity } = req.body;
  if (!name || !price || !Quantity) {
    return res.status(400).json({ message: "All fiels req" });
  }
  const newInventory = {
    id: Inventory.length ? Inventory[Inventory.length - 1].id + 1 : 1,
    name,
    price,
    Quantity,
  };

  Inventory.push(newInventory);

  res.status(201).json({ message: "created success" });
};
module.exports = { getInventory,CreateInventory };
