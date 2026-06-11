const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner(board){
    for(let z=0;z<8;z++){
        let i=winningPatterns[z][0],j=winningPatterns[z][1],k=winningPatterns[z][2];
        if(board[i]==board[j]&&board[j]==board[k]&&board[i]!=null) return board[i];
    }
    return null;
}

function checkDraw(board){
    return board.every(cell => cell !== null);
}

module.exports={checkWinner,checkDraw}