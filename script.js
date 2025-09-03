let image=document.getElementById("image")
let warning=document.getElementById("warning")
image.style.width="300px";
let count=300;
function increment(){
    if(count<=800){
        count+=5
        image.style.width=count+"px";
        warning.textContent="";
    }
    else{
        warning.textContent="Image is too big";
        warning.style.color="red";
    }
}
function decrement(){
    if(count>=100){
        count-=5
        image.style.width=count+"px";
        warning.textContent="";
    }
    else{
        warning.textContent="Image is too small";
        warning.style.color="red";
    }
}
function restart(){
    count=300;
    image.style.width=count+"px";
    warning.textContent="";
}