const pool = require("../../config/database");

module.exports = {
  getCourseDetailsByDepartmentId: (departmentId, callback) => {
    pool.query(
      `SELECT courseId, topic_name, department_id,status,created_by FROM courses WHERE department_id = ?`,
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
      "INSERT INTO courses (topic_name, department_id,status,created_by) VALUES ( ?, ?,?,?)",
      [data.topic_name, data.department_id, data.status, data.created_by],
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
      `SELECT courseId, topic_name, department_id,status,created_by FROM courses`,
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
      `SELECT courseId, topic_name, department_id,status,created_by FROM courses WHERE courseId = ?`,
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
      [data.topic, data.duration, data.category, data.department_id, data.id],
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
