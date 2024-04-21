const { createuser ,
    getuserbyuserid,
    getusers,
    updateuser,
    deleteuser,
    login
}= require("../controller/user.controllers");

const router = require("express").Router();
// const {  checktoken }= require("../../auth/token_validation");

router.post("/",createuser);
router.get("/",getusers);
router.get("/:id",getuserbyuserid);
router.patch("/",updateuser);
router.delete("/",deleteuser);

router.post("/login",login);
// router.post("/login",login);

module.exports=router;