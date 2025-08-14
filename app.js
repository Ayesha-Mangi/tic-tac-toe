let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetbtn");
let newGameBtn = document.querySelector("#newbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let count = 0;

let turnO = true; //playerX , playerO

const winPatterns = [[0,1,2],[3,4,5],[6,7,8],
                     [0,3,6],[0,4,8],[1,4,7],
                     [2,5,8] ,[2,4,6]
]

const drawGame = ()=> {
    msg.innerText = "Game draw!";
    msgContainer.classList.remove("hide");

}


const enableBoxes = ()=>{
    for(let box of boxes)
    {
        box.disabled = false;
        box.innerText = "";
    }
}
const resetGame = ()=>{
     turnO = true;
     enableBoxes();
     msgContainer.classList.add("hide");
     count = 0;
}

const disableBoxes = ()=>{
    for(let box of boxes)
    {
        box.disabled = true;
    }
}

const showWinner = (winner) =>{
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
}

const checkWinner = ()=> {
    for(pattern of winPatterns)
    {
        //      console.log(pattern[0] , pattern[1], pattern[2]);
        //     console.log(boxes[pattern[0]] , boxes[pattern[1]] , boxes[pattern[2]]);
        //     console.log(boxes[pattern[0]].innerText , boxes[pattern[1]].innerText , boxes[pattern[2]].innerText);

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != "")
        {
            if(pos1 == pos2 && pos2 == pos3)
            {
                // console.log("Winner" , pos1);
               disableBoxes();
               
                showWinner(pos1);
            }
            else 
            {
                if(count==9)
                {
                    drawGame();
                }
            }
        }
    }

}

 boxes.forEach((box) => {

   box.addEventListener("click", ()=> {
        // console.log("box was clicked");
        if(turnO)
        {
            box.style.color = "red";
             box.innerText = "O";
             turnO = false;
        }
        else{
            box.style.color = "black";
            box.innerText = "X";
            turnO = true;
        }
       
       box.disabled = "true";
        count++;
        checkWinner();
    });
        

});

newGameBtn.addEventListener("click" , resetGame);

resetBtn.addEventListener("click" , resetGame);

