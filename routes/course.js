const { Router } = require("express");
const { userMiddleware } = require("../middleware/user");
const { PurchaseModel,CourseModel } = require("../db");

const courseRouter = Router();

courseRouter.get("/purchase", userMiddleware,async function (req, res) {
  const userId = req.userIderId;
  const courseId=req.body.courseId;

  await PurchaseModel.create({
    userId:userId,
    courseId:courseId
  })


  res.json({
    message: "Course Purchased",
  });
});

courseRouter.get("/preview", userMiddleware,async function(req, res) {
    
  const courses = await CourseModel.find({});

  res.json({
      courses
  })
})
module.exports = {
  courseRouter: courseRouter,
};
