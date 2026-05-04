const userName =document.getElementById("username");
const email =document.getElementById("email");
const password =document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");

userName.addEventListener("input", ()=> {
    if (userName.Value.length <=3){
        document.getElementById("userError").innerText="Username must be at least 3 characters";
    }
    else {
        document.getElementById("userError").innerText="Looks good";
        document.getElementById("userError").innerText="success";
    }
});

email.addEventListener("input", ()=> {

})
