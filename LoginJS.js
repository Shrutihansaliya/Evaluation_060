var email = document.getElementById("email");
var password = document.getElementById("password");
var remember_me = document.getElementById("remember_me");

var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var rememberError = document.getElementById("rememberError");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;

email.addEventListener("input",validateEmail);
password.addEventListener("input",validatePassword);

function validateEmail(){
    var emailVal = email.value.trim();
    if(emailVal === ""){
        emailError.innerText = "Please enter your email id";
        return false;
    }
    if(!emailRegex.test(emailVal)){
        emailError.innerText = "Please enter a valid email id";
        return false;
    }
    emailError.innerText=  "";
    return true;
}

function validatePassword(){
    var passwordVal = password.value;
    if(passwordVal === ""){
        passwordError.innerText = "Please enter your password";
        return false;
    }
    if(passwordVal.length() < 8){
        passwordError.innerText = "Password must contain atleast 8 characters";
        return false;
    }
    if(!passwordRegex.test(passwordVal)){
        passwordError.innerText = "Your password must contain at least 1 upper alphabet, 1 lower alphabet, 1 digit and 1 special character.";
        return false;
    }
    passwordError.innerText=  "";
    return true;
}


function ValidateForm(e){
    var emailvalidate = validateEmail();
    var passwordValidate = validatePassword();

    if(!emailvalidate || !passwordValidate){
        e.preventDefault();
        return false;
    }
    alert("Login Successfully...");
    return true;
}


