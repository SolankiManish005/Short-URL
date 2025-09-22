const { getUser } = require("../service/auth")

function checkForAuthentication(req, res, next) {
    const tokenCookie = req.cookies?.token;
    
    req.user = null;

    if(!tokenCookie) return next();

    const token = tokenCookie
    const user = getUser(token);

    req.user = user
    return next()
}

// for Admin and User
function restrictTo(roles = []) {
    return function (req, res, next) {
        if(!req.user) return res.redirect("/login")

        if(!roles.includes(req.user.role)) return res.end('UnAuthorized')
    
        return next();
    }   
}



// async function restrictToLoggedinUserOnly(req, res, next) {
//     // const userUid = req.cookies?.uid;
//     const userUid = req.headers["Authorization"]

    
    
//     if(!userUid) return res.redirect("/login");
    
//     const token = userUid.split('Bearer ')[1]; // "Bearer [eyJhbGciOiJIU]"
    
//     const user = getUser(token);
//     // const user = getUser(userUid);
    
//     if(!user) return res.redirect("/login")
        
//         req.user = user;
//         next()
//     }
    
    
// async function checkAuth(req, res, next) {
//     console.log(req.headers,"*****************");

//     // const userUid = req.cookies?.uid;
//     const userUid = req.headers["authorization"];
//     const token = userUid.split("Bearer ")[1]

//     console.log(token,"token-------------------------------------");
    

//     const user = getUser(token);

//     req.user = user;
//     next()
// }

module.exports = {
    checkForAuthentication,
    restrictTo,
}