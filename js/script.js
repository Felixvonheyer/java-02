"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const blueColorBtn = document.getElementById("blueColorBtn");
const greenColorBtn = document.getElementById("greenColorBtn")



nightColorBtn.addEventListener("click", () => {
    document.body.style.background = "#121212";
})

lightColorBtn.addEventListener("click", () => {
   document.body.style.background = "#c62121"; 
})


blueColorBtn.addEventListener("click", () => {
   document.body.style.background = "#310fc6"; 
})

greenColorBtn.addEventListener("click", ()=> {
    document.body.style.background = "#0fc624"
})

