const { Router } = require("express");
const { adminMiddleware } = require("../middleware/admin");
const { JWT_ADMIN_PASSWORD } = require("../config");

const adminRouter = Router();

const { AdminModel, CourseModel } = require("../db");

// adminRouter.use(adminMiddleware);
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

adminRouter.post("/signup", async function (req, res) {
  const { email, password, firstname, lastname } = req.body;

  const hasedPassword = await bcrypt.hash(password, 10);

  await AdminModel.create({
    email: email,
    password: hasedPassword,
    firstname: firstname,
    lastname: lastname,
  });

  res.json({
    message: "Signup Succeded",
  });
  res.json({
    message: "Signup Endpoint",
  });
});

adminRouter.post("/signin", async function (req, res) {
  const { email, password } = req.body;

  const user = await AdminModel.findOne({
    email: email,
  });

  console.log(user);
  console.log(password);
  console.log(JWT_ADMIN_PASSWORD);

  const passwordMatch = bcrypt.compare(password, user.password);
  if (user && passwordMatch) {
    const token = jwt.sign({ id: user._id }, JWT_ADMIN_PASSWORD);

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

adminRouter.post("/course", adminMiddleware, async function (req, res) {
  const adminId = req.userId;
  const { title, description, imageUrl, price } = req.body;

  console.log(adminId);
  await CourseModel.create({
    title: title,
    description: description,
    imageUrl: imageUrl,
    price: price,
    creatorId: adminId
  });

  res.json({
    message: "Course created",
  });
});

adminRouter.put("/course", adminMiddleware, async function (req, res) {
  const adminId = req.userId;
  const { title, description, imageUrl, price, courseId } = req.body;

  console.log(courseId);
  console.log(adminId);
//   console.log(req);
  
  await CourseModel.updateOne(
    { _id: courseId, creatorId: adminId },
    {
      title: title,
      description: description,
      imageUrl: imageUrl,
      price: price,
    }
  );

  res.json({
    message: "Course Updated",
  });
});

adminRouter.get("/course/bulk", adminMiddleware, async function (req, res) {
    const adminId = req.userId;
  
  const courses=  await CourseModel.find(
      {creatorId: adminId }
    );
  
    res.json({
      message: "Get All the Courses",
      courses: courses
    });
});

module.exports = { adminRouter: adminRouter };
