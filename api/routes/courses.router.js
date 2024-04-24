const {
  createCourse,
  getCourseById,
  getCourseDetailsByDepartmentId,
  getCourses,
  updateCourse,
  deleteCourse,
} = require("../controller/courses.controllers");

const router = require("express").Router();
// const {  checktoken }= require("../../auth/token_validation");

router.post("/course", createCourse);
router.get("/course", getCourses);
router.get("/course/:id", getCourseById);
// router.get("/course:departmentId", getCourseDetailsByDepartmentId);
router.patch("/course", updateCourse);
router.delete("/course", deleteCourse);

module.exports = router;
