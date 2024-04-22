const userDao = require("../model/user.dao");

module.exports = {
  createUser: (userData, callback) => {
    return userDao.create(userData, callback);
  },

  getUsers: (callback) => {
    userDao.getusers(callback);
  },

  getUserById: (userId, callback) => {
   return userDao.getuserbyuserid(userId, callback);
  },
  getUserByEmailId: (emailId, callback) => {
    return userDao.getUserByEmailId(emailId, callback);
   },
  updateUser: (userData, callback) => {
    userDao.updateuser(userData, callback);
  },

  deleteUser: (userId, callback) => {
    userDao.deleteuser(userId, callback);
  },
};
