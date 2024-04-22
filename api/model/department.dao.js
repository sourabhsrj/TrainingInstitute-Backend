const pool = require("../../config/database");

module.exports = {
  createDepartment: (data, callback) => {
    pool.query(
      "INSERT INTO department (department_name,image_url, status, created_by) VALUES (?, ?, ?, ?)",
      [data.department_name, data.image_url, data.status, data.created_by],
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
      `select departmentId,department_name,image_url,status from department`,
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
      `SELECT departmentId,department_name,image_url,status FROM department WHERE departmentId = ?`,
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
      "UPDATE department SET department_name = ?,image_url=?, status = ?, updated_on = ?, updated_by = ? WHERE departmentId = ?",
      [
        data.department_name,
        data.image_url,
        data.status,
        data.updated_on,
        data.updated_by,
        data.departmentId,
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
      `DELETE FROM department WHERE departmentId = ?`,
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
