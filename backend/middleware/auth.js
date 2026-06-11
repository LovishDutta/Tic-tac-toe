const {validateToken}= require('../services/authentication.js')

function checkIfLoggedIn(req,res,next){
    const token=req.cookies?.token;
    if(!token) return res.status(401).json({message:"Not logged in"});
    const decodedInfo=validateToken(token);
    if(!decodedInfo) return res.status(401).json({message:"Invalid Token"});
    req.user=decodedInfo;
    next();
}

module.exports= checkIfLoggedIn