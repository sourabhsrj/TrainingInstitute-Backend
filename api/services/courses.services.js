const coursesDao = require("../model/courses.dao");

module.exports = {
  createCourse: (userData, callback) => {
    coursesDao.createCourse(userData, callback);
  },

  getCourses: (callback) => {
    coursesDao.getCourses(callback);
  },

  getCourseById: (courseId, callback) => {
    coursesDao.getCourseById(courseId, callback);
  },

  updateCourse: (userData, callback) => {
    coursesDao.updateCourse(userData, callback);
  },

  deleteCourse: (courseId, callback) => {
    coursesDao.deleteCourse(courseId, callback);
  },

  getCourseDetailsByDepartmentId: (departmentId, callback) => {
    coursesDao.getCourseDetailsByDepartmentId(departmentId, callback);
  }
};
