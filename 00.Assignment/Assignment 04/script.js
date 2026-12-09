let input = document.getElementById("input");
let counter = document.getElementById("counter");
input.addEventListener("input", function () {
    counter.innerHTML = input.value.length;
    if (input.value.length > 40) {
        counter.style.color = "red";
    } else {
        counter.style.color = "black";
    }
})