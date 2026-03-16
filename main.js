/* BURGER MENU */

const burger = document.getElementById("burger")
const nav = document.getElementById("nav")

burger.addEventListener("click", ()=>{
nav.classList.toggle("active")
})

/* CAROUSEL */

document.addEventListener("DOMContentLoaded", function(){

new Swiper(".mySwiper", {

slidesPerView: 2,
spaceBetween: 30,

navigation: {
nextEl: ".swiper-button-next",
prevEl: ".swiper-button-prev"
},

breakpoints: {

0: {
slidesPerView: 1
},

768: {
slidesPerView: 2
}

}

})

})

/* FORM VALIDATION */

const form = document.getElementById("repairForm")

form.addEventListener("submit", function(e){

e.preventDefault()

let valid = true

const name = document.getElementById("name")
const phone = document.getElementById("phone")
const problem = document.getElementById("problem")

document.getElementById("nameError").textContent=""
document.getElementById("phoneError").textContent=""
document.getElementById("problemError").textContent=""

if(name.value.trim().length < 2){
document.getElementById("nameError").textContent="Please enter a valid name"
valid=false
}

const phonePattern = /^[0-9\-\+\s]{7,15}$/

if(!phonePattern.test(phone.value)){
document.getElementById("phoneError").textContent="Enter valid phone number"
valid=false
}

if(problem.value.trim().length < 10){
document.getElementById("problemError").textContent="Describe the problem in more detail"
valid=false
}

if(valid){
alert("Form submitted!")
form.reset()
}

})