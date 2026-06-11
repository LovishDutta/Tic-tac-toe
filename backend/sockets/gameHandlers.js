const {getRoom} =require('../services/roomManager.js')
const {checkWinner,checkDraw} =require('../services/gameLogic.js')
module.exports = (io,socket) =>{
    socket.on("join-room",(roomId)=>{
        const room=getRoom(roomId)
        if(!room) return;
        const playerExistsInRoom= room.players.some((player)=>player.userId===socket.user.id)
        if(!playerExistsInRoom) return;
        socket.join(roomId)
        io.to(roomId).emit("room-state",{
            roomId: room.roomId,
            players: room.players,
            board: room.board,
            currentTurn: room.currentTurn,
            status: room.status
        })
    })


    socket.on("get-room-state",(roomId)=>{
        const room=getRoom(roomId)
        if(!room) return socket.emit("room-error","Room not found");
        const playerExistsInRoom = room.players.some(player => player.userId === socket.user.id);
        if(!playerExistsInRoom) return socket.emit("room-error","Unauthorized");
        socket.emit("room-state",{
            roomId: room.roomId,
            players: room.players,
            board: room.board,
            currentTurn: room.currentTurn,
            status: room.status
        });
    });


    socket.on("make-move",({ roomId, index })=>{
        const room=getRoom(roomId)
        if(!room) return;
        const player= room.players.find((player)=>player.userId===socket.user.id)
        if(!player) return;
        if(room.players.length < 2) return socket.emit("move-error","Waiting for second player");
        if(room.status === "ended") return socket.emit("move-error","Game already ended");
        if (player.symbol !== room.currentTurn) return socket.emit("move-error","Not your turn");
        if(room.board[index]!=null) return socket.emit("move-error","Cell not empty");
        if(index < 0 || index > 8) return socket.emit("move-error","Invalid cell");
        room.board[index]=player.symbol;
        const winner = checkWinner(room.board);
        const draw= checkDraw(room.board);
        if(winner!=null){
            io.to(roomId).emit("game-over",{
                winner,
                board:room.board
            })
            room.status="ended"
            return
        }
        if(draw){
            io.to(roomId).emit("game-over",{
                winner:null,
                draw:true,
                board:room.board
            })
            room.status="ended"
            return
        }
        if(room.currentTurn=='X') room.currentTurn='O';
        else room.currentTurn='X';
        io.to(roomId).emit("made-move",{
            index,
            symbol:player.symbol,
            board: room.board,
            nextTurn: room.currentTurn,
        })
    })
}