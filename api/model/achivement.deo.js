
const pool = require("../../config/database");

module.exports = {
  createAchievement: (data, callback) => {
    pool.query(
      "INSERT INTO achievements (achievement_name, duration, course_id) VALUES (?, ?, ?)",
      [data.achievement_name, data.duration, data.course_id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },
  getAchievements: (callback) => {
    pool.query(
      `SELECT id, achievement_name, duration, course_id FROM achievements`,
      [],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },

  getAchievementById: (id, callback) => {
    pool.query(
      `SELECT id, achievement_name, duration, course_id FROM achievements WHERE id = ?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },
  updateAchievement: (data, callback) => {
    pool.query(
      "UPDATE achievements SET achievement_name = ?, duration = ?, course_id = ? WHERE id = ?",
      [
        data.achievement_name,
        data.duration,
        data.course_id,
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

  deleteAchievement: (id, callback) => {
    pool.query(
      `DELETE FROM achievements WHERE id = ?`,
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
