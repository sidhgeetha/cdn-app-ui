
const toggleEl = document.getElementById("toggle");
const gridOneEl = document.getElementById("gridone");
const gridTwoEl = document.getElementById("gridtwo");


toggleEl.addEventListener("change" , ()=>{
    if(toggleEl.checked){
        gridOneEl.classList.add("hidden")
        gridTwoEl.classList.remove("hidden");
    }
    else{
        gridOneEl.classList.remove("hidden");
         gridTwoEl.classList.add("hidden");
    }
});