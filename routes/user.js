const express = require("express");
const { userMiddleware } = require("../middleware/user");
const Router = express.Router;
const { UserModel, PurchaseModel, CourseModel } = require("../db");
const userRouter = Router();
const jwt = require("jsonwebtoken");
// const jwt_user_password = 'jwtUserPwd';
// userRouter.use(userMiddleware);
const bcrypt = require("bcrypt");
const {JWT_USER_PASSWORD} = require('../config');
userRouter.post("/signup", async function (req, res) {
  console.log(req.body);
  const { email, password, firstname, lastname } = req.body;
  const hasedPassword = await bcrypt.hash(password, 10);

  await UserModel.create({
    email: email,
    password: hasedPassword,
    firstname: firstname,
    lastname: lastname,
  });

  res.json({
    message: "Signup Succeded",
  });
});

userRouter.post("/signin", async function (req, res) {
  const { email, password } = req.body;

  const user = await UserModel.findOne({
    email: email
  });
  // console.log(user);
  // console.log(password);
  
  const passwordMatch= bcrypt.compare(password, user.password);
  // console.log(passwordMatch);

  if (user && passwordMatch) {

    const token = jwt.sign({ id: user._id }, JWT_USER_PASSWORD);

    res.json({
      message: "Signin Succeded",
      token: token,
    });
  } else {
    res.status(403).json({
      message: "Signin Failed",
    });
  }
});

userRouter.get("/purchases", userMiddleware,async function (req, res) {
  
  const userId= req.userId;
  

  const purchases = await PurchaseModel.find({userId:userId});

  const coursesData = await CourseModel.find({ _id: {$in: purchases.map(x=> x.courseId)}});

  
  
  res.json({
    purchases,
    coursesData
  });
});

module.exports = { userRouter: userRouter };
