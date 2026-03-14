const express = require('express');

const router = express.Router();

// Simple placeholder list of crops
router.get('/', (req, res) => {
  const crops = [
    { id: 1, name: 'Wheat' },
    { id: 2, name: 'Rice' },
    { id: 3, name: 'Maize' },
  ];
  res.json(crops);
});

module.exports = router;

