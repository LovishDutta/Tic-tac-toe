const jwt=require('jsonwebtoken');

const secret=process.env.JWT_SECRET

function createTokenForUser(user){
    if(!user) return null;
    return jwt.sign({
        email:user.email,
        id:user._id,
        username:user.username
    },secret);
}

function validateToken(token){
    try {
        return jwt.verify(token,secret);
    } catch (error) {
        console.log("Token didn't match");
    }
}

module.exports={
    createTokenForUser,
    validateToken
}