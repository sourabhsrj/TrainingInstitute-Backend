const pool = require("../../config/database");

module.exports = {
  createDepartment: (data, callback) => {
    pool.query(
      "INSERT INTO department (department_name, status, created_on, created_by) VALUES (?, ?, ?, ?)",
      [data.department_name, data.status, data.created_on, data.created_by],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },
  getDepartments: (callback) => {
    pool.query(
      `SELECT id, department_name, status FROM department`,
      [],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },

  getDepartmentById: (id, callback) => {
    pool.query(
      `SELECT id, department_name, status FROM department WHERE id = ?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },
  updateDepartment: (data, callback) => {
    pool.query(
      "UPDATE department SET department_name = ?, status = ?, updated_on = ?, updated_by = ? WHERE id = ?",
      [
        data.department_name,
        data.status,
        data.updated_on,
        data.updated_by,
        data.id,
      ],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },

  deleteDepartment: (id, callback) => {
    pool.query(
      `DELETE FROM department WHERE id = ?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },
};
