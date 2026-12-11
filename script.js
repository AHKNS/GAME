let boxes = document.querySelectorAll(".box");
const result = document.querySelector("#result");
const computer = document.querySelector("#compChoice");
const player = document.querySelector("#player");
let player_scr = document.querySelector("#person");
let computer_scr = document.querySelector("#computer");

let p_score = 0;
let c_score = 0;

const showChoce = (user , comp) => {
    player.innerText = `Player Select ${user}`;
    computer.innerText = `Comp Select ${comp}`;


}
// count score

const count =(win) => {

if(win === true){
p_score ++ ;
player_scr.innerText = p_score;
}else{
c_score ++ ;
computer_scr.innerText = c_score;
}

}



// declare draw

const draw =() =>{
    console.log("Game is Draw");
    result .innerText = "Game Draw !";
    result.style.backgroundColor = "rgb(45, 196, 125)";
    player.style.backgroundColor = " rgb(120, 196, 160)";
    computer.style.backgroundColor = "rgb(122, 184, 155)";
}

//show winner

const showWinner = (win) =>{
if(win === true){
    console.log( "you win");
    result .innerText = "You Win !";
    result.style.backgroundColor = " green";
    player.style.backgroundColor = " green";
    computer.style.backgroundColor = "rgb(122, 184, 155)"
}else{
    console.log( "computer win");
    result .innerText = "Computer Win !";
    result.style.backgroundColor = "red";
    computer.style.backgroundColor = "red";
    player.style.backgroundColor = " rgb(120, 196, 160)";
}
}

//computer choice

const comp_ch =() =>{
let choice  = ["rock" , "paper" , "scissors"] ;  
    let comp_choice = Math.floor(Math.random()*3);
    return choice[comp_choice];
}

// Game 

const playGame =(userChoice) =>{
let user = userChoice;
let comp = comp_ch();
console.log("player = " , user);
console.log( "computer = " , comp);

//gamelogic

if(user === comp){
    draw();
    showChoce(user , comp);
}else{
    let player_win = true ;
    if(user === "rock"){
        player_win = comp === "paper" ? false : true ;
    }else if(user === "paper"){
       player_win = comp === "scissors" ? false : true ;
    }else if(user === "scissors"){
        player_win = comp === "rock" ? false : true ;
    }
showWinner(player_win);
count(player_win);
showChoce(user , comp);
}
}

// Player choice

boxes.forEach( (choice) =>{
 choice.addEventListener("click" , () => {
const  userChoice = choice.getAttribute("id");
playGame(userChoice);
 })   ;
});