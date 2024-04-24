const {
  createuser,
  getUserByUserId,
  getUserByEmailId,
  getusers,
  updateuser,
  deleteuser,
  login,
} = require("../controller/user.controllers");

// const {
//   createDepartment,
//   getDepartmentById,
//   getDepartments,
//   updateDepartment,
//   deleteDepartment,
// } = require("../controller/department.controllers");

const router = require("express").Router();
// const {  checktoken }= require("../../auth/token_validation");

router.post("/users", createuser);
router.get("/users", getusers);
router.get("/users/:id", getUserByUserId);
router.patch("/users", updateuser);
router.delete("/users", deleteuser);
router.get("/users/:emailId", getUserByEmailId);

router.post("/login", login);
// router.post("/login",login);

// department routs

// router.post("/department", createDepartment);
// router.get("/department", getDepartments);
// router.get("/department/:id", getDepartmentById);
// router.patch("/department", updateDepartment);
// router.delete("/department", deleteDepartment);

module.exports = router;
