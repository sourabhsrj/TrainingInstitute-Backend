const pool = require("../../config/database")

module.exports={
    create: (data,callback)=>{
        pool.query(
            'insert into users (firstname,lastname,gender,email,password,mobilenumber) values(?,?,?,?,?,?)',[
                data.first_name,
                data.last_name,
                data.gender,
                data.email,
                data.password,
                data.number
            ],
            (error,results,fields)=>{
                if(error){
                   return callback(error);
                }
                return callback(null,results);
            
            }
        );
    },
    getusers: callback=>{
        pool.query(
            `select id,firstname,lastname,gender,email,mobilenumber from users`,
            [],
            (error,results,fields)=>{
                if(error){
                    return callback(error);
                }
                return callback(null,results);
            }
        );
    },

    getuserbyuserid: (id,callback)=>{
        pool.query(
            `select id,firstname,lastname,gender,email,mobilenumber from users where id =?`,
            [id],
            (error,results,fields)=>{
                if(error){
                    return callback(error);
                }
                return callback(null,results[0]);
            }
        );
    },
    updateuser: (data,callback)=>{
        pool.query(
            'update users set firstname=? ,lastname=?,gender=?,email=?,password=?,mobilenumber=? where id =?',[
                data.first_name,
                data.last_name,
                data.gender,
                data.email,
                data.password,
                data.number,
                data.id
            ],
            (error,results,fields)=>{
                if(error){
                   callback(error);
                }
                return callback(null,results[0]);
            
            }
        );
    },
            
     deleteuser: (data,callback)=>{
        pool.query(
            `delete from user where id=?`,
            [data.id],
            (error,results,fields)=>{
                if(error){
                    return callback(error);
                }
                return callback(null,results[0]);
            }
        );
    },

    // getuserbyuseremail:(email,callback)=>{
    //     pool.query(
<<<<<<< HEAD:api/model/user.service.js
    //         `select * from user where email =?`,
=======
    //         `select * from registration where email =?`,
>>>>>>> 984367668776d19907766c405ceca4e1925655f3:api/user.service.js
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