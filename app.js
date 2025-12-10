let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");

let compscoreboard=document.querySelector("#comp-score");
let userscoreboard=document.querySelector("#user-score");

const showinner=(userwin,compchoice,userchoice)=>{
    if(userwin){
        msg.innerText=`You Win!! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="Green";
        msg.style.color="White";
        userScore++;
        userscoreboard.innerText=userScore;
    }else{
        msg.innerText=`You Lose!!  ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="Red";
        msg.style.color="Black";
        compScore++;
        compscoreboard.innerText=compScore;
    }
}

const drawgame=()=>{
    msg.innerText="The Game is Draw. Play Again ";
    msg.style.backgroundColor="Yellow";
    msg.style.color="Black";
}


const getcompchoice=()=>{
    const comp=["Stone","Paper","Scissor"];
    const randidx=Math.floor(Math.random()*3);
    return comp[randidx];
}

const playgame=(userchoice) =>{
    console.log("The userchoice is",userchoice);
    const compchoice=getcompchoice();
    console.log("The computer choice was",compchoice);

    if(userchoice===compchoice){
        drawgame();
        return;
    }else{
        let userwin=true;
        if(userchoice==="Paper"){
            userwin=compchoice==="Scissor"?false:true;
        }
         else if(userchoice==="Scissor"){
            userwin=compchoice==="Stone"?false:true;
        }
         else if(userchoice==="Stone"){
            userwin=compchoice==="Paper"?false:true;
        }
        showinner(userwin,compchoice,userchoice);
    }
    
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })
});