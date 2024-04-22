const pool = require("../../config/database");

module.exports = {
  create: (data, callback) => {
    pool.query(
      "insert into users (firstname,lastname,gender,email,password,mobilenumber) values(?,?,?,?,?,?)",
      [
        data.first_name,
        data.last_name,
        data.gender,
        data.email,
        data.password,
        data.number,
      ],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },
  getusers: (callback) => {
    pool.query(
      `select userId,firstname,lastname,gender,email,mobilenumber from users`,
      [],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results);
      }
    );
  },

  getuserbyuserid: (id, callback) => {
    pool.query(
      `select userId,firstname,lastname,gender,email,mobilenumber from users where userId =?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },

  getUserByEmailId: (id, callback) => {
    pool.query(
      `select userId,firstname,lastname,gender,email,mobilenumber from users where email =?`,
      [id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },
  updateuser: (data, callback) => {
    pool.query(
      "update users set firstname=? ,lastname=?,gender=?,email=?,password=?,mobilenumber=? where id =?",
      [
        data.first_name,
        data.last_name,
        data.gender,
        data.email,
        data.password,
        data.number,
        data.id,
      ],
      (error, results, fields) => {
        if (error) {
          callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },

  deleteuser: (data, callback) => {
    pool.query(
      `delete from user where id=?`,
      [data.id],
      (error, results, fields) => {
        if (error) {
          return callback(error);
        }
        return callback(null, results[0]);
      }
    );
  },

  // getuserbyuseremail:(email,callback)=>{
  //     pool.query(
  //         `select * from user where email =?`,

  //         [email],
  //         (error,results,fields)=>{
  //             if(error){
  //                 callback(error);
  //             }
  //             return callback(null,results[0]);
  //         }
  //     );
  // }
};
