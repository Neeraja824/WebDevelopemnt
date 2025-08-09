time=3600
setInterval(function(){
    time=time-1
    hours=document.getElementsByClassName("Hours")[0].innerText=parseInt(time/3600)
    minutes=document.getElementsByClassName("Minutes")[0].innerText=parseInt(time/60)
    seconds=document.getElementsByClassName("Seconds")[0].innerText=time%60
    console.log(minutes,":",seconds)
},1000)