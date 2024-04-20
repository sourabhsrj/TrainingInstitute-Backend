const achievementDao = require("../model/achievement.dao");

module.exports = {
  createAchievement: (userData, callback) => {
    achievementDao.createAchievement(userData, callback);
  },

  getAchievements: (callback) => {
    achievementDao.getAchievements(callback);
  },

  getAchievementById: (achievementId, callback) => {
    achievementDao.getAchievementById(achievementId, callback);
  },

  updateAchievement: (userData, callback) => {
    achievementDao.updateAchievement(userData, callback);
  },

  deleteAchievement: (achievementId, callback) => {
    achievementDao.deleteAchievement(achievementId, callback);
  }
};
