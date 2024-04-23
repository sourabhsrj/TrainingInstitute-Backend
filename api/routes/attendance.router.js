const {
    createattendance,
    getAttendance,
    getAttendanceById,
    updateAttendance,
    deleteAttendance
  } = require("../controller/attendance.controllers");


  
  const router = require("express").Router();
  // const {  checktoken }= require("../../auth/token_validation");
  
  router.post("/attendance", createattendance);
  router.get("/attendance",getAttendance);
  router.get("/attendance/:id",  getAttendanceById);
  router.patch("/attendance",updateAttendance);
  router.delete("/attendance",  deleteAttendance);

  module.exports = router;