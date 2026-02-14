const clock = document.querySelector('#clock')

setInterval(function(){
    let localDate = new Date()
    clock.innerHTML = localDate.toLocaleTimeString()
},1000)