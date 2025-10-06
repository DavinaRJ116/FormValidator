
const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const successMessage = document.getElementById("successMessage");
const strengthMessage = document.getElementById("strengthMessage");


const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const specialCharPattern = /[^A-Za-z0-9]/;

togglePassword.addEventListener("click", () => {
    const type = password.type === "password" ? "text" : "password";
    password.type = type;
    togglePassword.textContent = type === "password" ? "Show" : "Hide";
});

toggleConfirmPassword.addEventListener("click", () => {
    const type = confirmPassword.type === "password" ? "text" : "password";
    confirmPassword.type = type;
    toggleConfirmPassword.textContent = type === "password" ? "Show" : "Hide";
});


password.addEventListener("input", () => {
    const val = password.value;
    if (val.length < 8) {
        strengthMessage.innerText = "Weak";
        strengthMessage.style.color = "red";
    } else if (/[A-Z]/.test(val) && /[a-z]/.test(val) && /\d/.test(val) && specialCharPattern.test(val)) {
        strengthMessage.innerText = "Strong";
        strengthMessage.style.color = "green";
    } else {
        strengthMessage.innerText = "Medium";
        strengthMessage.style.color = "orange";
    }
});

function validateField(field, pattern, message) {
    const errorSpan = field.nextElementSibling;
    if (pattern.test(field.value)) {
        field.style.borderColor = "green";
        errorSpan.innerText = "";
        return true;
    } else {
        field.style.borderColor = "red";
        errorSpan.innerText = message;
        return false;
    }
}


fullName.addEventListener("input", () => validateField(fullName, namePattern, "Enter at least 3 letters"));
email.addEventListener("input", () => validateField(email, emailPattern, "Invalid email format"));
password.addEventListener("input", () => validateField(password, passwordPattern, "Min 8 chars, upper, lower, number & special char"));


confirmPassword.addEventListener("input", () => {
    const errorSpan = confirmPassword.nextElementSibling;
    if (confirmPassword.value === password.value && password.value !== "") {
        confirmPassword.style.borderColor = "green";
        errorSpan.innerText = "";
    } else {
        confirmPassword.style.borderColor = "red";
        errorSpan.innerText = "Passwords do not match";
    }
});


form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateField(fullName, namePattern, "Enter at least 3 letters");
    const isEmailValid = validateField(email, emailPattern, "Invalid email format");
    const isPasswordValid = validateField(password, passwordPattern, "Min 8 chars, upper, lower, number & special char");

    let isConfirmPasswordValid = false;
    const confirmError = confirmPassword.nextElementSibling;
    if (confirmPassword.value === "") {
        confirmPassword.style.borderColor = "red";
        confirmError.innerText = "Please confirm your password";
    } else if (confirmPassword.value !== password.value) {
        confirmPassword.style.borderColor = "red";
        confirmError.innerText = "Passwords do not match";
    } else {
        confirmPassword.style.borderColor = "green";
        confirmError.innerText = "";
        isConfirmPasswordValid = true;
    }

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        successMessage.innerText = "Form Submitted Successfully!";
        successMessage.style.color = "green";

        form.reset();
        strengthMessage.innerText = "";
        [fullName, email, password, confirmPassword].forEach(input => input.style.borderColor = "#ccc");
    } else {
        successMessage.innerText = "";
    }
});
