const User = require('../models/user.js')
async function userLogin(req,res){
    const {email,password} = req.body
    if((!email)||(!password)) return res.status(400).json({message:"Add all details"})
    try {
    const token=await User.matchPasswordAndCreateToken(email,password)
    res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite:
        process.env.NODE_ENV === "production"
            ? "none"
            : "lax"
});
    return res.status(200).json({message:"login successful"})
    } catch (error) {
        return res.status(400).json({message:`login not successful:${error.message}`})
    }
}
async function userSignin(req,res){
    const {email,username,password} = req.body
    if((!email)||(!password)||(!username)) return res.status(400).json({message:"Add all details"})
    try {
        await User.create({
        email,
        username,
        password
        })
        return res.status(200).json({message:"Signup successful"}) 
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}

async function profileAnalytics(req,res){
    const user = req.user
    const userInDatabase= await User.findById(user.id)
    if(!userInDatabase) return res.status(400).json({message:"user not found"})
    return res.status(200).json({email:userInDatabase.email, username:userInDatabase.username,totalMatches:userInDatabase.totalMatches,totalWins:userInDatabase.totalWins})
}
module.exports ={
    userLogin,
    userSignin,
    profileAnalytics
}