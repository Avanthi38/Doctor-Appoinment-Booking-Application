document.getElementById("appointmentForm").addEventListener("submit", function(e){
e.preventDefault();
let name = document.getElementById("name").value;
let doctor = document.getElementById("doctor").value;
let date = document.getElementById("date").value;
let time = document.getElementById("time").value;

document.getElementById("message").innerText =
"Appointment booked successfully for " + name + " with " + doctor + " on " + date + " at " + time;

});