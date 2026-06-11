const rooms = new Map()

function createRoom(roomPassword,userId,username){
    const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const room={
        roomId,
        roomPassword,
        players:[{userId,username,symbol:'X'}],
        status:"waiting",
        board: Array(9).fill(null),
        currentTurn: 'X'
    }
    rooms.set(roomId,room)
    return room 
}
function joinRoom(roomId,password,username,userId){
    const room =rooms.get(roomId)
    if(!room) throw new Error("Room doesn't exist")
    if(room.roomPassword!==password) throw new Error("Password doesn't match")
    if(room.players.length>=2) throw new Error("Room is full")
    room.players.push({userId,username,symbol:'O'})
    room.status="playing"
    return room
}
function getRoom(roomId){
    const room =rooms.get(roomId)
    return room
}

module.exports={
    createRoom,
    joinRoom,
    getRoom
}