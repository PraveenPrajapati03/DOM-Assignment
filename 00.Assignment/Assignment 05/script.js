let form = document.getElementById("form")
let nam = document.getElementById("name")
let label = document.getElementById("label")
let btn = document.getElementById("btn")
let msg = document.getElementById("msg")
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    nam.style.display="none"
    label.style.display="none"
    msg.style.display="block"
})