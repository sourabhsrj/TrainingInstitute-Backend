require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const userrouter = require("./api/routes/users.router");
const departmentrouter = require("./api/routes/department.router");
const achievement = require("./api/routes/achievement.router");
const attendance = require("./api/routes/attendance.router");
const course = require("./api/routes/courses.router");
app.use(express.json());

app.use("/api/", userrouter);
app.use("/api/", achievement);
app.use("/api/", attendance);
app.use("/api", course);

app.use("/api/", departmentrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);
// app.use("/api/users", userrouter);

app.listen(5000, () => {
  console.log("server up and running");
});
