const userName =document.getElementById("username");
const email =document.getElementById("email");
const password =document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");
const form = document.getElementById("form");

userName.addEventListener("input", ()=> {
    if (userName.value.length < 3){
        document.getElementById("userError").innerText="Username must be at least 3 characters";
    }
    else {
        document.getElementById("userError").innerText = "Looks good";
        document.getElementById("userError").className = "success";
    }
});

email.addEventListener("input", ()=> {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(pattern)) {
        document.getElementById("emailError").innerText= "Enter a valid email";
    }
    else {
        document.getElementById("emailError").innerText="Looks good";
        document.getElementById("emailError").className="success";
    }
});

password.addEventListener("input", ()=> {
    if (password.value.length >= 8) {
        document.getElementById("passError").innerText= "Password must be at least 8 characters";
    }
    else {
        document.getElementById("passError").innerText="Strong password";
        document.getElementById("passError").className="success";
    }
});

confirmPassword.addEventListener("input", ()=> {
    if (confirmPassword.value !== password.value) {
        document.getElementById("confirmError").innerText= "Passwords do not match";
    }
    else {
        document.getElementById("confirmError").innerText="Password match";
        document.getElementById("confirmError").className="success";
    }
});

form.addEventListener("submit", function (e) {
    e.preventDefault(); 
    validateForm();
});

function validateForm() {
    if(
        userName.value.length >=3 &&
        email.value.includes("@") &&
        password.value.length > 8 &&
        password.value === confirmPassword.value
    ) {
        localStorage.setItem("username",userName.value);
        localStorage.setItem("email",email.value);
        localStorage.setItem("password",password.value);
        window.location.href="expensetracker.html";
    } else {
        alert ("Please fix errors before submitting.");
    }   
}