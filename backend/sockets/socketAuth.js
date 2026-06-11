const jwt=require('jsonwebtoken')
const cookie=require('cookie')
function socketAuth(socket,next){
    try {
        const cookies=cookie.parse(socket.handshake.headers.cookie||"")
        const token=cookies.token
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        socket.user=decoded
        next()
    } catch (error) {
        next(new Error("Unauthorized"))
    }
}

module.exports=socketAuth