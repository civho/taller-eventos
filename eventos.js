
document.querySelector("div").addEventListener('click',function(){
    alert('Hola! Soy el div')
})

document.querySelector("input").addEventListener('click',function(e){
    alert('Hola!')
    e.stopPropagation()
})