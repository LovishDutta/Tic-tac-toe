const socketAuth=require('./socketAuth.js')
const gameHandlers=require('./gameHandlers.js')
module.exports= (io) =>{
    io.use(socketAuth)
    io.on("connection",(socket)=>{
        console.log("Client connected:",socket.id);
        gameHandlers(io,socket)
        socket.on("disconnect",()=>{
            console.log("Client disconnected:",socket.id);
        })
    })
}