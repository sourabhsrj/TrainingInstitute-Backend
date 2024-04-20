const notesDeo = require("../model/notes.dao");

module.exports = {
  createAchievement: (userData, callback) => {
    notesDeo.createAchievement(userData, callback);
  },

  getAchievements: (callback) => {
    notesDeo.getAchievements(callback);
  },

  getAchievementById: (achievementId, callback) => {
    notesDeo.getAchievementById(achievementId, callback);
  },

  updateAchievement: (userData, callback) => {
    notesDeo.updateAchievement(userData, callback);
  },

  deleteAchievement: (achievementId, callback) => {
    notesDeo.deleteAchievement(achievementId, callback);
  }
};
