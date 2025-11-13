/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
   [0, 1, 2],
   [3, 4, 5],
   [6, 7, 8],
   [0, 3, 6],
   [2, 5, 8],
   [0, 4, 8],
   [2, 4, 6],
   [1, 4, 7]
];

/*---------------------------- Variables (state) ----------------------------*/

let board; //state of the squares
let turn; //whose turn is
let winner; // boolean true false
let tie; //boolean tie- true or false

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.getElementById('message');
const boardSq = document.querySelector('.board')
const resetBtnEl = document.querySelector('#reset')

/*-------------------------------- Functions --------------------------------*/
 function init () {
   console.log("game initialized!");

    board = ['', '', '' , '' , '' , '' , '' , '' , '']; 
    turn = "X";
    winner = false;
    tie = false;
    render()
    };
 
 init();

function render() {
   updateBoard();
   updateMessage();
}


function updateBoard() {
   board.forEach((cell, index) => {
   const square = squareEls[index];
   square.textContent = cell;
   //colors
   if(cell ==='X'){ square.style.color ='blue'}
   else if (cell=== 'O'){square.style.color= 'pink'}
   else {square.style.color = 'black'}
   });
}

function updateMessage() {
   if (winner=== false && tie === false) {
      messageEl.textContent = `It's ${turn}'s turn!`;
   }
   else if (winner ===false && tie ===true){
      messageEl.textContent = `It's a tie!`
   }
   else {messageEl.textContent = `Congratulations ${turn}! You WON!`}
}


function handleClick(event) {
  console.log(event.target.id)
  const squareIndex = event.target.id
  if(board[squareIndex]=== 'X' || board[squareIndex]=== 'O') return
  if ( winner === true) return
  placePiece(squareIndex)
  checkForWinner()
  checkForTie()
  switchPlayerTurn()
  render()
}


function placePiece(index){
      board[index] = turn
  
}
function checkForWinner(){
   winningCombos.forEach((combo)=>{
  
      if (board[combo[0]]!== '' && board[combo[0]]=== board[combo[1]] && board[combo[0]] === board[combo[2]]){
         winner = true
         console.log(winner)
      }
   })

}

function checkForTie(){
   if(winner === true)return
   if (board.includes('')){
      tie= false
   }
   else {
      tie = true
      console.log(tie)
   }

}
function switchPlayerTurn(){
   if (winner ===true) return
   if (turn === 'X'){ turn ='O'}
   else { turn = 'X'}

}
/*----------------------------- Event Listeners -----------------------------*/

boardSq.addEventListener('click', handleClick)
resetBtnEl.addEventListener('click', init)
