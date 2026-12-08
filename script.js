let count = document.querySelector(".count");
let decrease =  document.querySelector(".btn1");
let reset =  document.querySelector(".btn2");
let increase =  document.querySelector(".btn3");

let num= 0;

increase.addEventListener("click",function(){
    num++;
    count.innerText = num;
    
});

decrease.addEventListener("click",function(){
    num--;
    count.innerText = num;
    
});

reset.addEventListener("click",function(){
    num=0;
    count.innerText = num;
});





