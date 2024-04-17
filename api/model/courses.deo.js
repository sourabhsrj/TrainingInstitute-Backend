const pool = require("../../config/database");

module.exports = {
  getCourseDetailsByDepartmentId: (departmentId, callback) => {
    pool.query(
      `SELECT id, topic, duration, category FROM courses WHERE department_id = ?`,
      [departmentId],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },

  createCourse: (data, callback) => {
    pool.query(
      "INSERT INTO courses (topic, duration, category, department_id) VALUES (?, ?, ?, ?)",
      [data.topic, data.duration, data.category, data.department_id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },
  getCourses: (callback) => {
    pool.query(
      `SELECT id, topic, duration, category, department_id FROM courses`,
      [],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },

  getCourseById: (id, callback) => {
    pool.query(
      `SELECT id, topic, duration, category, department_id FROM courses WHERE id = ?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },
  updateCourse: (data, callback) => {
    pool.query(
      "UPDATE courses SET topic = ?, duration = ?, category = ?, department_id = ? WHERE id = ?",
      [
        data.topic,
        data.duration,
        data.category,
        data.department_id,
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

  deleteCourse: (id, callback) => {
    pool.query(
      `DELETE FROM courses WHERE id = ?`,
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
