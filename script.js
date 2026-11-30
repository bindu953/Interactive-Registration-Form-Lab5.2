// Select input fields
const customUserNameInput = document.getElementById("username")
const customPasswordInput = document.getElementById("password")
const customConfirmInputPasswordInput = document.getElementById("confirmPassword")
const customEmailInput = document.getElementById("email")

// Select error message elements
const customUserNameError = document.getElementById("usernameError")
const customPasswordError = document.getElementById("passwordError")
const customConfirmPasswordInputError = document.getElementById("confirmPasswordError")
const customEmailError = document.getElementById("emailError")

// Select success message element
const successMessage = document.getElementById("successMessage");

// Select the registration form
const customForm = document.getElementById("registrationForm")

// Function to assign validation properties to input fields
function initializeValidation() {

    // Assign validation properties to username
    customUserNameInput.required = true;
    customUserNameInput.minLength = 3;

    // Assign validation properties to email
    customEmailInput.required = true;

    // Assign validation properties to password
    customPasswordInput.required = true;
    customPasswordInput.minLength = 8;
    customPasswordInput.pattern = "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}";

    // Assign validation properties to confirm password
    customConfirmInputPasswordInput.required = true;
}

customUserNameInput.addEventListener("blur", function (event) {

    customUserNameInput.required = true
    customUserNameInput.minlength = 3;
    if (customUserNameInput.validity.typeMismatch) {
        customUserNameInput.setCustomValidity('Please enter a valid user name, for example, name@example.com.');
    } else if (customUserNameInput.validity.valueMissing) {
        customUserNameInput.setCustomValidity('We need your user name to signup')
    } else {
        customUserNameInput.setCustomValidity(''); // Clear custom error if valid
    }
    // Display the custom message or clear it
    customUserNameError.textContent = customUserNameInput.validationMessage;

    // Check if username is empty or contains only spaces
    if (customUserNameInput.validity.valueMissing ||
        customUserNameInput.value.trim() === "") {

        showError(username, usernameError,
            "Username is required.");

    }
    // Check minimum username length
    else if (customUserNameInput.validity.tooShort ||
        customUserNameInput.value.trim().length < username.minLength) {

        showError(username, usernameError,
            `Username must be at least ${username.minLength} characters long.`);

    }
    else {
        // Clear error if username is valid
        clearError(username, usernameError);
    }

})

// Function to display an error message
function showError(inputElement, errorElement, message) {

    // Display the error message
    errorElement.textContent = message;

    // Remove valid styling
    inputElement.classList.remove("valid");

    // Add invalid styling
    inputElement.classList.add("invalid");

}

// Function to clear an error message
function clearError(inputElement, errorElement) {

    // Remove the error message
    errorElement.textContent = "";

    // Remove invalid styling
    inputElement.classList.remove("invalid");

    // Add valid styling
    inputElement.classList.add("valid");

}

customEmailInput.addEventListener("blur", function (event) {

    if (customEmailInput.validity.typeMismatch) {
        showError(customEmailInput, emailError,
            "Please enter a valid email address, for example, name@example.com.")
    } else if (customEmailInput.validity.valueMissing) {
        showError(customEmailInput, emailError,
            "We need your email address to contact you!")
    } else {
        // Clear error if username is valid
        clearError(customEmailInput, customEmailError);
    }    

})

// Prevent form submission if you want to handle it entirely with JS
customForm.addEventListener('submit', function (event) {
    if (!customForm.checkValidity()) {
        event.preventDefault(); // Stop the default behavior of a form submission
        // You might want to focus on the first invalid field or show a summary
    }
});

// Initialize validation rules
initializeValidation();

// Load saved username when the page opens
//loadUsername();