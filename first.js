let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newgamebtn=document.querySelector("#new");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,5],
    [3,4,5],
    [6,7,8],
];
const resetgame=()=>{
    turnO=true;
    eableboxes();
    msgcontainer.classList.add("hide");

}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});
const eableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const showwinner=(winner)=>{
    msg.innerText=`congratulations , winner is ${winner}`;
    msgcontainer.classList.remove("hide")
    disableboxes();
}
const checkwinner=()=>{
    for(let pattern of winpattern){
        let pos1va=boxes[pattern[0]].innerText;
        let pos2va=boxes[pattern[1]].innerText;
        let pos3va=boxes[pattern[2]].innerText;
        if(pos1va!="" && pos2va!="" && pos3va!=""){
            if(pos1va===pos2va && pos2va===pos3va){
                console.log("winner");
            showwinner(pos1va);
            }
        }

    }
};
newgamebtn.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);
