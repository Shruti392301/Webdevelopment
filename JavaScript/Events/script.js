let button = document.getElementById("btn")

button.addEventListener("click", ()=>{
    alert("Warning")
})

button.addEventListener("click", ()=>{
    document.querySelector(".box").innerHTML = "<b> Enjoy!</b>"
})