/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

/*---------------------------- Variables (state) ----------------------------*/

let board = [];
let turn = 'X';
let winner = false;
let tie = false;

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');

/*-------------------------------- Functions --------------------------------*/

function init(){
    console.log("Initializing");
    board = ['','','','','','','','',''];
    turn = 'X';
    winner = false;
    tie = false;
    render();
}

function render(){
    updateBoard();
    updateMessage();
}

function updateBoard(){
    board.forEach((value,index)=>{
        squareEls[index].textContent = value;
           })

}

function updateMessage(){
    if (winner === false && tie === false){
        messageEl.textContent = turn + "'s Turn";
     } else if(winner === false && tie === true){
         messageEl.textContent = "It's a Tie!";
    } else {
         messageEl.textContent = "You Win!";
    }
}

function handleClick(event){
    const squareIndex = event.target.id;

if(board[squareIndex] !== '' || winner === true || tie === true){
    return;
    }

placePiece(squareIndex);

checkForWinner();

switchPlayerTurn();

 render();
}

const checkForWinner = () => {
  winningCombos.forEach((winningCombo)=>{
    if(
        board[winningCombo[0]] != '' && 
        board[winningCombo[0]] === board[winningCombo[1]] &&
        board[winningCombo[0]] === board[winningCombo[2]]
    ) {
        winner = true;
    }

  })
};

function checkForTies(){
    if(winner){
        tie=false;
        return;
    }

if(board.indexOf('') == -1){
        tie=true;
    }


        
}

function switchPlayerTurn(){
    if(winner || tie){
        return;
    }

if(turn === 'X'){
        turn = "O"
    }else{
        turn = "X"
    }
}

function placePiece(index){
    board[index] = turn;
}

/*----------------------------- Event Listeners -----------------------------*/

for(let i=0; i < squareEls.length; i++){
    squareEls[i].addEventListener('click',handleClick)
}

init();


