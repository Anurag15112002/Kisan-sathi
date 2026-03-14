const express = require('express');
const {
  getFarmers,
  getFarmer,
  createFarmer,
  updateFarmer,
  deleteFarmer,
} = require('../controllers/farmer.controller');

const router = express.Router();

router.get('/', getFarmers);
router.get('/:id', getFarmer);
router.post('/', createFarmer);
router.put('/:id', updateFarmer);
router.delete('/:id', deleteFarmer);

module.exports = router;

