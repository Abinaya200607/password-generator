// ===============================
// ELEMENTS
// ===============================

const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strengthText = document.getElementById("strengthText");

// ===============================
// CHARACTER SETS
// ===============================

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+?><:{}[]";

// ===============================
// UPDATE LENGTH
// ===============================

length.addEventListener("input", () => {
    lengthValue.textContent = length.value;
});

// ===============================
// GENERATE PASSWORD
// ===============================

generateBtn.addEventListener("click", generatePassword);

function generatePassword(){

    let chars = "";

    if(uppercase.checked) chars += upperChars;
    if(lowercase.checked) chars += lowerChars;
    if(numbers.checked) chars += numberChars;
    if(symbols.checked) chars += symbolChars;

    if(chars === ""){
        alert("Select at least one option.");
        return;
    }

    let result = "";

    for(let i=0; i<length.value; i++){

        let random = Math.floor(Math.random() * chars.length);

        result += chars[random];

    }

    password.value = result;

    checkStrength(result);

}

// ===============================
// COPY PASSWORD
// ===============================

copyBtn.addEventListener("click", () => {

    if(password.value === ""){
        alert("Generate a password first.");
        return;
    }

    navigator.clipboard.writeText(password.value);

    copyBtn.innerHTML = "✅";

    setTimeout(() => {

        copyBtn.innerHTML = "📋";

    },1500);

});

// ===============================
// PASSWORD STRENGTH
// ===============================

function checkStrength(pass){

    if(pass.length <= 8){

        strengthText.textContent = "Weak";
        strengthText.style.color = "red";

    }

    else if(pass.length <= 14){

        strengthText.textContent = "Medium";
        strengthText.style.color = "orange";

    }

    else{

        strengthText.textContent = "Strong";
        strengthText.style.color = "lime";

    }

}

// ===============================
// AUTO GENERATE
// ===============================

generatePassword();