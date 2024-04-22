const coursesDao = require("../model/courses.dao");

module.exports = {
  createCourse: (userData, callback) => {
    return coursesDao.createCourse(userData, callback);
  },

  getCourses: (callback) => {
    return coursesDao.getCourses(callback);
  },

  getCourseById: (courseId, callback) => {
    return coursesDao.getCourseById(courseId, callback);
  },

  updateCourse: (userData, callback) => {
    return coursesDao.updateCourse(userData, callback);
  },

  deleteCourse: (courseId, callback) => {
    coursesDao.deleteCourse(courseId, callback);
  },

  getCourseDetailsByDepartmentId: (departmentId, callback) => {
    coursesDao.getCourseDetailsByDepartmentId(departmentId, callback);
  },
};
