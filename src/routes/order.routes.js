const express = require('express');

const router = express.Router();

// Simple placeholder to create order
router.post('/', (req, res) => {
  const order = req.body;
  res.status(201).json({ message: 'Order received', order });
});

module.exports = router;

