require('dotenv').config()

const express = require("express");
const app = express();
const port = 3000;
const {userRouter} = require("./routes/user");
const {courseRouter} = require("./routes/course");
const {adminRouter} = require("./routes/admin");
const mongoose = require("mongoose");
app.use(express.json());

app.use("/api/v1/user",userRouter);
app.use("/api/v1/course",courseRouter);
app.use("/api/v1/admin",adminRouter);
 console.log("Success!");

async function main(){
    await mongoose.connect(process.env.MONGO_URL);

    app.listen(port);
    console.log("listening to port 3000");


    
}

main();