require('dotenv').config();
const express=require('express')
const mongoose=require('mongoose')
const http=require('http')
const port=process.env.PORT
const app=express()
const userRouter=require('./routes/user.js')
const gameRouter=require('./routes/game.js')
const cookieParser= require('cookie-parser')
const {Server}=require('socket.io')
const cors=require("cors")
const CLIENT_URL = process.env.CLIENT_URL;
mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB connected")).catch((err)=>console.log("Error while connecting MongoDB:",err));



app.use(express.json())
app.use(cors({
    origin:CLIENT_URL,
    credentials:true
}))
app.use(cookieParser())
app.use('/user',userRouter)
app.use('/game',gameRouter)


app.get('/',(req,res)=>{
    res.send("server is running")
})

const server=http.createServer(app)

const io=new Server(server,{
    cors:{
        origin:CLIENT_URL,
        credentials:true
    }
})
const initializeSockets= require("./sockets/index.js")
initializeSockets(io)
server.listen(port,()=>console.log(`Server started at Port ${port}`));