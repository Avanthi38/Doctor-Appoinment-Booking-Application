document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if(email === "admin@gmail.com" && password === "1234"){
        document.getElementById("message").style.color="green";
        document.getElementById("message").innerText="Login Successful";
        setTimeout(function(){
            window.location.href="index.html";
        },1000);
    }
    else{
        document.getElementById("message").innerText="Invalid Email or Password";
    }
});