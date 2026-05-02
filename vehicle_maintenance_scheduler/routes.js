const express = require("express");
const router = express.Router();
const Vehicle = require("./model");
const Log = require("../logging_middleware/logs");
router.post("/", async (req, res) => {
  try {
    const v = await Vehicle.create(req.body);
    await Log("backend", "info", "vehicle", "created");
    res.status(201).json(v);
  }
   catch (err) {
    await Log("backend", "error", "vehicle", err.message);
    res.status(500).json({ error: err.message });
  }
});
router.get("/", async (req, res) => {
  try {
    const list = await Vehicle.find();
    await Log("backend", "info", "vehicle", "fetched");
    res.json(list);
  } 
  catch (err) {
    await Log("backend", "error", "vehicle", err.message);
    res.status(500).json({ error: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ msg: "not found" });
    }
    await Log("backend", "info", "vehicle", "updated");
    res.json(updated);
  }
  catch (err) {
    await Log("backend", "error", "vehicle", err.message);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;