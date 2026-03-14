const getHealth = (req, res) => {
  res.json({ status: 'ok', message: 'Kisan Sathi backend is running' });
};

module.exports = { getHealth };

