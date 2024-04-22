const achievementDao = require("../model/achivement.dao");

module.exports = {
  createAchievement: (userData, callback) => {
    return achievementDao.createAchievement(userData, callback);
  },

  getAchievements: (callback) => {
    return achievementDao.getAchievements(callback);
  },

  getAchievementById: (achievementId, callback) => {
    return achievementDao.getAchievementById(achievementId, callback);
  },

  updateAchievement: (userData, callback) => {
    return achievementDao.updateAchievement(userData, callback);
  },

  deleteAchievement: (achievementId, callback) => {
    return achievementDao.deleteAchievement(achievementId, callback);
  },
};
