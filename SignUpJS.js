var nameVal = document.getElementById("name");
var male = document.getElementById("male");
var female = document.getElementById("female");
var dob = document.getElementById("dob");
var country = document.getElementById("country");
var password = document.getElementById("password");
var cfpassword = document.getElementById("cfpassword");
var terms = document.getElementById("terms");

var nameErr = document.getElementById("nameError");
var genderErr = document.getElementById("genderError");
var dobErr = document.getElementById("dobError");
var countryErr = document.getElementById("countryError");
var passwordErr = document.getElementById("passwordError");
var cfpasswordErr = document.getElementById("cfpasswordError");
var termsErr = document.getElementById("termsError");

nameVal.addEventListener("input", nameValidate);
male.addEventListener("change", genderValidate);
female.addEventListener("change", genderValidate);
dob.addEventListener("change", dobValidate);
country.addEventListener("change", countryValidate);
password.addEventListener("input", passwordValidate);
cfpassword.addEventListener("input", cfpasswordValidate);
terms.addEventListener("change", termsValidate);

function nameValidate(){
    var nameString = nameVal.value.trim();
    const nameRegEx = /^[A-Za-z\s]+$/; 
    
    if(nameString === ""){
        nameErr.textContent = "Please enter your name";
        return false;
    }
    if(!nameRegEx.test(nameString)){
        nameErr.textContent = "Name can contain only alphabets";
        return false;
    }
    nameErr.textContent = "";
    return true;
}

function genderValidate() { 
    if(!male.checked && !female.checked){
        genderErr.textContent = "Please select your gender";
        return false;
    }
    genderErr.textContent = "";
    return true; 
}

function dobValidate() { 
    if(!dob.value){
        dobErr.textContent = "Please select your Date of birth";
        return false;
    }
    dobErr.textContent = "";
    return true; 
}

function countryValidate() { 
    if(country.value === ""){
        countryErr.textContent = "Please select your Country";
        return false;
    }
    countryErr.textContent = "";
    return true; 
}
function passwordValidate() {
    var passwordVal = password.value;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
    if(passwordVal === ""){
        passwordErr.innerText = "Please enter your password";
        return false;
    }
    if(passwordVal.length < 8){
        passwordErr.innerText = "Password must contain atleast 8 characters";
        return false;
    }
    if(!passwordRegex.test(passwordVal)){
        passwordErr.innerText = "Your password must contain at least 1 upper alphabet, 1 lower alphabet, 1 digit and 1 special character.";
        return false;
    } 
    passwordErr.textContent = "";
    return true; 
}
function cfpasswordValidate() { 
    var cfpasswordVal = cfpassword.value;
    
    if(cfpasswordVal === ""){
        cfpasswordErr.innerText = "Please enter your password again for confirmation";
        return false;
    }
    if(cfpasswordVal != password.value){
        cfpasswordErr.innerText = "Confirm password must be matched with password";
        return false;
    }
    cfpasswordErr.textContent = "";
    return true; 
}

function termsValidate() {
    if(!terms.checked){
        termsErr.textContent = "Agree Terms and Conditions";
        return false;
    } 
    termsErr.textContent = "";
    return true; 
}

function validateFormData(event){
    let nameValid = nameValidate();
    let genderValid = genderValidate();
    let dobValid = dobValidate();
    let countryValid = countryValidate();
    let passwordValid = passwordValidate();
    let cfpasswordValid = cfpasswordValidate();
    let isCheckedTerms = termsValidate();
    if(!nameValid || !genderValid || !dobValid || !countryValid || !passwordValid || !cfpasswordValid || !isCheckedTerms){
        event.preventDefault();
        return false;
    }
    alert("Registered Successfully...");
    return true;
}


