const {Schema,model}=require('mongoose')
const {createHmac, randomBytes} =require("crypto");
const { createTokenForUser } = require("../services/authentication");
const userSchema= new Schema({
    email:{
        type:String,
        required:true,
        unique: true
    },
    username:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true,
    },
    totalMatches:{
        type:Number,
        default:0
    },
    salt:{
        type:String,
    },
    totalWins:{
        type:Number,
        default:0
    }
},{timestamps:true})

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const salt = randomBytes(16).toString("hex");
    const hashedPassword = createHmac("sha256", salt)
        .update(this.password)
        .digest("hex");

    this.salt = salt;
    this.password = hashedPassword;
});

userSchema.static('matchPasswordAndCreateToken',async function(email,password){
    const user= await this.findOne({email});
    if(!user) throw new Error("user not found");
    const salt=user.salt;
    const hashedPassword=user.password;
    const newPass=createHmac("sha256", salt)
        .update(password)
        .digest("hex");
    if(hashedPassword!==newPass) throw new Error("password didn't match");
    const token= createTokenForUser(user);
    return token;
})

const User= model("user",userSchema)

module.exports= User