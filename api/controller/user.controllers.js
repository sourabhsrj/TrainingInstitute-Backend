const pool = require("../../config/database");
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../services/user.services");
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const express = require("express");

// const { sign } = require("jsonwebtoken");

module.exports = {
  login: async (req, res) => {
    const body = req.body;

    const salt = genSaltSync(10);
    body.password = hashSync(body.password, salt);
    console.log("login");
    try {
      const check = this.getUserByEmailId(body.email);

      if (check.email) {
        res.json("exist");
      } else {
        res.json("notexist");
      }
    } catch (e) {
      res.json("fail");
    }
  },
  createuser: (req, res) => {
    console.log("create user");
    const body = req.body;
    const salt = genSaltSync(10); // Corrected function name to genSaltSync
    body.password = hashSync(body.password, salt); // Corrected function name to hashSync
    createUser(body, (err, results) => {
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
  getuserbyuserid: (req, res) => {
    const id = req.params.id;
    getUserById(id, (err, results) => {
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
  getusers: (req, res) => {
    getUsers((err, results) => {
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

  updateuser: (req, res) => {
    const body = req.body;
    const salt = genSaltSync(10); // Corrected function name to genSaltSync
    body.password = hashSync(body.password, salt); // Corrected function name to hashSync
    updateUser(body, (err, results) => {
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
  deleteuser: (req, res) => {
    const id = req.body;
    deleteUser(data, (err, results) => {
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

  getUserByEmailId: (req, res) => {
    const id = req.params.emailId;
    getUserByEmailId(id, (err, results) => {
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

  // login:(req,res)=>{
  //     const body = req.body;
  //     getuserbyuseremail(body.email,(err,results)=>{
  //         if(err){
  //             console.log(err);
  //         }
  //         if(!results){
  //             return res.json({
  //                 success: 0 ,
  //                 data :"invalid email or password"
  //             });
  //         }
  //         const result = compareSync(body.password,results.password);
  //         if(result){
  //             results.password = undefined;
  //             const jsonwebtoken =sign({result: results},"khushal12" ,{
  //                 expiresIn:"1h"
  //             });
  //           return res.json({
  //                 success:1,
  //                 message:"login succssfully",
  //                 token: jsonwebtoken
  //             });
  //         }
  //         else{
  //             return res.json({
  //                 success:0,
  //                 data:"invalid email or password"
  //             });
  //         }
  //     });
  // }
};
