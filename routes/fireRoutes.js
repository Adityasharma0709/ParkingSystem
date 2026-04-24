// routes/fireRoutes.js
const express = require("express");
const router = express.Router();

router.post("/alert", (req, res) => {
  const { lotId, fire } = req.body;

  console.log(`🔥 FIRE ALERT from ${lotId}:`, fire);

  req.io.emit("fire-alert", { lotId, fire });

  res.json({ success: true });
});

module.exports = router;