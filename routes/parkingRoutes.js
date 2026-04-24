const express = require("express");
const router = express.Router();
const Parking = require("../models/Parking");

// 🔴 Update from Raspberry Pi
router.post("/update", async (req, res) => {
  try {
    const { lotId = "A1", slots } = req.body;

    let parking = await Parking.findOne({ lotId });

    if (!parking) {
      parking = new Parking({ lotId, slots });
    } else {
      parking.slots = slots;
    }

    await parking.save();

    // 🔥 Emit via socket (we’ll inject io later)
    req.io.emit("parking-update", parking);

    res.json(parking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 Get current parking status
router.get("/", async (req, res) => {
  let parking = await Parking.findOne({ lotId: "A1" });

  if (!parking) {
    parking = await Parking.create({
      lotId: "A1",
      slots: [false, false, false, false]
    });
  }

  res.json(parking);
});

module.exports = router;