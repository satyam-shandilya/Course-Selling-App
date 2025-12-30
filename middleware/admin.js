const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require('../config');


function adminMiddleware(req, res, next){

   try{ const token = req.headers.token;
    const decoded = jwt.verify(token,JWT_ADMIN_PASSWORD);
// console.log(decoded);
// console.log(decoded.id);

    if (decoded){
        req.userId = decoded.id;

// console.log('req.userId');
// console.log(req.userId);

        next();
    } else{
        res.status(403).json({
            message:"You are not signed In"
        })
    }

   }
   catch{
    res.status(400).json({
        message:"Authentication Error"
    })
   }

}

module.exports = {adminMiddleware:adminMiddleware};


