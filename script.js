const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");

const CHARACTERS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-={}[]<>?/|"
};

// Update length display
lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
    generatePassword();
});

// Generate button
generateBtn.addEventListener("click", generatePassword);

// Generate on Enter key
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        generatePassword();
    }
});

// Copy password
copyBtn.addEventListener("click", async () => {

    if (!passwordInput.value) return;

    try {
        await navigator.clipboard.writeText(passwordInput.value);

        copyBtn.textContent = "Copied ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1500);

    } catch {
        alert("Failed to copy password.");
    }

});

// Generate Password
function generatePassword() {

    let characterPool = "";

    if (uppercase.checked)
        characterPool += CHARACTERS.uppercase;

    if (lowercase.checked)
        characterPool += CHARACTERS.lowercase;

    if (numbers.checked)
        characterPool += CHARACTERS.numbers;

    if (symbols.checked)
        characterPool += CHARACTERS.symbols;

    if (characterPool === "") {

        alert("Please select at least one option.");

        passwordInput.value = "";

        updateStrength(0);

        return;
    }

    const passwordLength = Number(lengthSlider.value);

    let password = "";

    for (let i = 0; i < passwordLength; i++) {

        const randomIndex = Math.floor(
            Math.random() * characterPool.length
        );

        password += characterPool[randomIndex];
    }

    passwordInput.value = password;

    calculateStrength(password);
}

// Strength Calculation
function calculateStrength(password) {

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    updateStrength(score);
}

function updateStrength(score) {

    if (score <= 2) {

        strengthText.textContent = "Weak";

        strengthFill.style.width = "33%";

        strengthFill.style.background = "#ef4444";

    }

    else if (score <= 4) {

        strengthText.textContent = "Medium";

        strengthFill.style.width = "66%";

        strengthFill.style.background = "#f59e0b";

    }

    else {

        strengthText.textContent = "Strong";

        strengthFill.style.width = "100%";

        strengthFill.style.background = "#22c55e";

    }
}

// Generate first password automatically
generatePassword();