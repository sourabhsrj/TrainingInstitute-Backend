const departmentDeo = require("../model/department.dao");

module.exports = {
  createDepartment: (userData, callback) => {
    departmentDeo.createDepartment(userData, callback);
  },

  getDepartments: (callback) => {
    departmentDeo.getDepartments(callback);
  },

  getDepartmentById: (departmentId, callback) => {
    departmentDeo.getDepartmentById(departmentId, callback);
  },

  updateDepartment: (userData, callback) => {
    departmentDeo.updateDepartment(userData, callback);
  },

  deleteDepartment: (departmentId, callback) => {
    departmentDeo.deleteDepartment(departmentId, callback);
  }
};
