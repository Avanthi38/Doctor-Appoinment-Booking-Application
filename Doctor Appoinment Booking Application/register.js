document.getElementById("registerForm").addEventListener("submit", function(e){
e.preventDefault();
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let age=document.getElementById("age").value;
let gender=document.getElementById("gender").value;
document.getElementById("message").innerText =
"Registration Successful for " + name;

});