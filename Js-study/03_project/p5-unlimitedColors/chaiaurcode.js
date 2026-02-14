const start = document.querySelector('#start')
const stop = document.querySelector('#stop')

const changeColor = function(){
   const hex = "0123456789ABCDEF";
   let color = "#"
   for(let i = 0; i < 6; i++){
     color += hex[Math.floor(Math.random()*16)]
   }

   document.querySelector('body').style.backgroundColor = color
}

let inter;
start.addEventListener('click',function(){
  if(inter == null){
    console.log("Start")
    inter = setInterval(changeColor,1000)
  }
})

stop.addEventListener('click',function(){
  clearInterval(inter)
  inter = null;
  console.log("Stop")
})