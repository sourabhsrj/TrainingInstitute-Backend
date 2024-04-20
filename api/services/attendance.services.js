const attendanceDao = require("../model/attendance.dao");

module.exports = {
  createAttendance: (userData, callback) => {
    attendanceDao.createAttendance(userData, callback);
  },

  getAttendance: (callback) => {
    attendanceDao.getAttendance(callback);
  },

  getAttendanceById: (attendanceId, callback) => {
    attendanceDao.getAttendanceById(attendanceId, callback);
  },

  updateAttendance: (userData, callback) => {
    attendanceDao.updateAttendance(userData, callback);
  },

  deleteAttendance: (attendanceId, callback) => {
    attendanceDao.deleteAttendance(attendanceId, callback);
  },

  getAttendanceByUserId: (userId, callback) => {
    attendanceDao.getAttendanceByUserId(userId, callback);
  }
};
