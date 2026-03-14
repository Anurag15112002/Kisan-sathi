const pool = require('../config/db');

const listFarmers = async () => {
  const result = await pool.query('SELECT id, name, phone, village, crops FROM farmers ORDER BY id');
  return result.rows;
};

const getFarmerById = async (id) => {
  const result = await pool.query('SELECT id, name, phone, village, crops FROM farmers WHERE id = $1', [id]);
  return result.rows[0] || null;
};

const createFarmer = async (data) => {
  const result = await pool.query(
    'INSERT INTO farmers (name, phone, village, crops) VALUES ($1, $2, $3, $4) RETURNING id, name, phone, village, crops',
    [data.name, data.phone, data.village || '', data.crops || []]
  );
  return result.rows[0];
};

const updateFarmer = async (id, data) => {
  const result = await pool.query(
    `UPDATE farmers
     SET name = COALESCE($1, name),
         phone = COALESCE($2, phone),
         village = COALESCE($3, village),
         crops = COALESCE($4, crops)
     WHERE id = $5
     RETURNING id, name, phone, village, crops`,
    [data.name ?? null, data.phone ?? null, data.village ?? null, data.crops ?? null, id]
  );
  return result.rows[0] || null;
};

const deleteFarmer = async (id) => {
  const result = await pool.query('DELETE FROM farmers WHERE id = $1', [id]);
  return result.rowCount > 0;
};

module.exports = {
  listFarmers,
  getFarmerById,
  createFarmer,
  updateFarmer,
  deleteFarmer,
};

