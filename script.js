const clock=document.getElementsByClassName("clock")[0];
setInterval((function(){
    let time=new Date();
    clock.innerHTML=time.toLocaleTimeString();
}),1000)