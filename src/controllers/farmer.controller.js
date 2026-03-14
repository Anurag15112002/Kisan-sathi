const farmerService = require('../services/farmer.service');

const getFarmers = async (req, res) => {
  try {
    const data = await farmerService.listFarmers();
    res.json(data);
  } catch (err) {
    console.error('Error fetching farmers', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getFarmer = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const farmer = await farmerService.getFarmerById(id);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.json(farmer);
  } catch (err) {
    console.error('Error fetching farmer', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const createFarmer = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.name || !payload.phone) {
      return res.status(400).json({ message: 'name and phone are required' });
    }
    const farmer = await farmerService.createFarmer(payload);
    res.status(201).json(farmer);
  } catch (err) {
    console.error('Error creating farmer', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const updateFarmer = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = await farmerService.updateFarmer(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.json(updated);
  } catch (err) {
    console.error('Error updating farmer', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const deleteFarmer = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const ok = await farmerService.deleteFarmer(id);
    if (!ok) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting farmer', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getFarmers,
  getFarmer,
  createFarmer,
  updateFarmer,
  deleteFarmer,
};

