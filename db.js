const mongoose= require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

console.log("connected to!");

const User = new Schema({
    firstname: String,
    lastname: String,
    email: {type:String, unique:true},
    password: String
});

const Admin = new Schema({
    firstname: String,
    lastname: String,
    email:  {type:String, unique:true},
    password: String
});

const Courses = new Schema({
    title: String,
    userId: ObjectId,
    price: String,
    description:String,
    imageUrl:String,
    creatorId:ObjectId

});

const Purchases = new Schema({
    courseId: ObjectId,
    userId: ObjectId

});

const UserModel = mongoose.model('users',User);
const AdminModel = mongoose.model('admins',Admin);
const CourseModel = mongoose.model('courses',Courses);
const PurchaseModel = mongoose.model('purchases',Purchases);

module.exports= {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
}