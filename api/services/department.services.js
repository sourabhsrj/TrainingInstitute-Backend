const departmentDao = require("../model/department.dao");

module.exports = {
  createDepartment: (departmentData, callback) => {
    return departmentDao.createDepartment(departmentData, callback);
  },

  getDepartments: (callback) => {
    return departmentDao.getDepartments(callback);
  },

  getDepartmentById: (departmentId, callback) => {
    return departmentDao.getDepartmentById(departmentId, callback);
  },
  updateDepartment: (departmentData, callback) => {
    return departmentDao.updateDepartment(departmentData, callback);
  },

  deleteDepartment: (departmentId, callback) => {
    return departmentDao.deleteDepartment(departmentId, callback);
  },
};
