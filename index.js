require("dotenv").config();
const express = require("express");
const app = express();
const userrouter = require("./api/routes/users.router");
const departmentrouter = require("./api/routes/department.router");
const achievement = require("./api/routes/achievement.router");
const attendance = require("./api/routes/attendance.router");
app.use(express.json());

app.use("/api/", userrouter);
app.use("/api/", achievement);
app.use("/api/", attendance);

// app.use("/api/users/department", departmentrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);

app.listen(5000, () => {
  console.log("server up and running");
});
