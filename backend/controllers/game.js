const {createRoom,joinRoom} = require('../services/roomManager.js')
function roomCreation(req,res){
    const {password}=req.body
    if(!password) return res.status(400).json({message:"Enter password"})
    const user=req.user
    const room= createRoom(password,user.id,user.username)
    const { roomPassword, ...roomData } = room;
    return res.status(200).json(roomData)
}
function roomJoining(req,res){
    const {roomId,password}=req.body
    if(!password||(!roomId)) return res.status(400).json({message:"Enter both details"})
    try {
        const user=req.user
        const room=joinRoom(roomId,password,user.username,user.id)
        const { password: _, ...roomData } = room;
        return res.status(200).json(roomData)
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}

module.exports={
    roomCreation,
    roomJoining
}