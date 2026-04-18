let btn = document.getElementById("btn");
let out= document.getElementById("output");
let form = document.querySelector("form");
let reset = document.getElementById("reset");

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    out.innerText= "Submitted!!";
    form.reset();
});
reset.addEventListener("click",()=>{
    out.innerText = "";
});