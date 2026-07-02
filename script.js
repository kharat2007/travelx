// Replace the entire script.js

const form=document.querySelector(".contact-form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Our travel expert will contact you soon.");

form.reset();

});