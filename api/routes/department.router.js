const {
  createDepartment,
  getDepartmentById,
  getDepartments,
  updateDepartment,
  deleteDepartment,
} = require("../controller/department.controllers");

const router = require("express").Router();
// const {  checktoken }= require("../../auth/token_validation");

router.post("/department", createDepartment);
router.get("/department", getDepartments);
router.get("/department:id", getDepartmentById);
router.patch("/department", updateDepartment);
router.delete("/department", deleteDepartment);

module.exports = router;
