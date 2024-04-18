const{
    createDepartment,
    getDepartmentById,
    updateDepartment,
    deleteDepartment,
    getDepartments
}= require("../model/department.dao");

const { genSaltSync, hashSync, compareSync } = require("bcrypt");
module.exports = {
    createDepartment: (req, res) => {
      const body = req.body;
      const salt = genSaltSync(10); // Corrected function name to genSaltSync
      body.password = hashSync(body.password, salt); // Corrected function name to hashSync
      createDepartment(body, (err, results) => {
        if (err) {
          console.log(err);
          return res.status(500).json({
            success: 0,
            message: "Database connection error",
          });
        }
        return res.status(200).json({
          success: 1, // Changed to 1 for success
          data: results,
        });
      });
    },

    getDepartmentById: (req, res) => {
        const id = req.params.id;
        getDepartmentById(id, (err, results) => {
          if (err) {
            console.log(err);
          }
          if (!results) {
            return res.json({
              success: 0,
              message: "record not found",
            });
          }
          return res.json({
            success: 1,
            message: results,
          });
        });
      },
    
      getDepartments: (req, res) => {
        getDepartments((err, results) => {
          if (err) {
            console.log(err);
            return;
          }
    
          return res.json({
            success: 1,
            message: results,
          });
        });
      },

      updateDepartment: (req, res) => {
        const body = req.body;
        const salt = genSaltSync(10); // Corrected function name to genSaltSync
        body.password = hashSync(body.password, salt); // Corrected function name to hashSync
        updateDepartment(body, (err, results) => {
          if (err) {
            console.log(err);
            return;
          }
          return res.json({
            success: 1,
            message: "updates successfully",
          });
        });
      },

      deleteDepartment: (req, res) => {
        const id = req.body;
        deleteDepartment(data, (err, results) => {
          if (err) {
            console.log(err);
            return;
          }
          if (!results) {
            return res.json({
              success: 0,
              message: "record not found",
            });
          }
          return res.json({
            success: 1,
            message: "user deleted successfully",
          });
        });
      },
}