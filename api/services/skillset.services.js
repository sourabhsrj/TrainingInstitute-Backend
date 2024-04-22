const skillsetDao = require("../model/skillset.dao");

module.exports = {
  createSkillSet: (userData, callback) => {
    skillsetDao.createSkillSet(userData, callback);
  },

  getSkillSets: (callback) => {
    skillsetDao.getSkillSets(callback);
  },

  getSkillSetById: (skillSetId, callback) => {
    skillsetDao.getSkillSetById(skillSetId, callback);
  },

  updateSkillSet: (userData, callback) => {
    skillsetDao.updateSkillSet(userData, callback);
  },

  deleteSkillSet: (skillSetId, callback) => {
    skillsetDao.deleteSkillSet(skillSetId, callback);
  },

  getAllSkillSetByUserId: (userId, callback) => {
    skillsetDao.getAllSkillSetByUserId(userId, callback);
  },
};
