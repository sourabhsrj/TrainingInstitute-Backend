const userDao = require("../model/user.dao");

module.exports = {
  createUser: (userData, callback) => {
    userDao.create(userData, callback);
  },

  getUsers: (callback) => {
    userDao.getusers(callback);
  },

  getUserById: (userId, callback) => {
    userDao.getuserbyuserid(userId, callback);
  },

  updateUser: (userData, callback) => {
    userDao.updateuser(userData, callback);
  },

  deleteUser: (userId, callback) => {
    userDao.deleteuser(userId, callback);
  }
};
