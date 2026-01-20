const db = require('../config/db');

exports.getAllStudents = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM tbl_student');
  res.json(rows);
};
