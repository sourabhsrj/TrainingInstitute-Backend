const{
    createattendance,
    getAttendance,
    updateAttendance,
    deleteAttendance,
    getAttendanceById,
    getAttendanceByUserId
}= require("../model/attendance.dao");

const { genSaltSync, hashSync, compareSync } = require("bcrypt");
module.exports = {
    createattendance: (req, res) => {
      const body = req.body;
      // const salt = genSaltSync(10); 
      // body.password = hashSync(body.password, salt); 
      createattendance(body, (err, results) => {
        if (err) {
          console.log(err);
          return res.status(500).json({
            success: 0,
            message: "Database connection error",
          });
        }
        return res.status(200).json({
          success: 1,
          data: results,
        });
      });
    },
    getAttendanceByUserId: (req, res) => {
        const userId = req.params.userId;
        getAttendanceByUserId(userId, (err, results) => {
          if (err) {
            console.log(err);
            return res.status(500).json({
              success: 0,
              message: "Database connection error",
            });
          }
          if (!results) {
            return res.status(404).json({
              success: 0,
              message: "No courses found for the department ID",
            });
          }
          return res.status(200).json({
            success: 1,
            data: results,
          });
        });
      },

    getAttendanceById: (req, res) => {
      console.log("attendance called")
        const id = req.params.id;
        getAttendanceById(id, (err, results) => {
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
    
      getAttendance: (req, res) => {
        getAttendance((err, results) => {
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

      updateAttendance: (req, res) => {
        const body = req.body;
        // const salt = genSaltSync(10); // Corrected function name to genSaltSync
        // body.password = hashSync(body.password, salt); // Corrected function name to hashSync
        updateAttendance(body, (err, results) => {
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

      deleteAttendance: (req, res) => {
        const id = req.body.attendanceid; // Get the attendance ID from req.body
        deleteAttendance(id, (err, results) => { // Pass the attendance ID to deleteAttendance function
            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: 0,
                    message: "Database error",
                });
            }
            if (!results || results.affectedRows === 0) { // Check if no rows were affected
                return res.json({
                    success: 0,
                    message: "Record not found",
                });
            }
            return res.json({
                success: 1,
                message: "Attendance deleted successfully",
            });
        });
    }
    
}