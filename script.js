// Lab 2: Interactive User Registration Form

// Select input fields
const customUserNameInput = document.getElementById("username");
const customPasswordInput = document.getElementById("password");
const customConfirmInputPasswordInput = document.getElementById("confirmPassword");
const customEmailInput = document.getElementById("email");

// Select error message elements
const customUserNameError = document.getElementById("usernameError");
const customPasswordError = document.getElementById("passwordError");
const customConfirmPasswordInputError = document.getElementById("confirmPasswordError");
const customEmailError = document.getElementById("emailError");

// Select success message element
const successMessage = document.getElementById("successMessage");

// Select error summary element
const errorSummary = document.getElementById("errorSummary");

// Select the registration form
const customForm = document.getElementById("registrationForm");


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


// Function to display an error message
function showError(inputElement, errorElement, message) {

    // Set custom validation error
    inputElement.setCustomValidity(message);

    // Display the error message
    errorElement.textContent = message;

    // Remove valid styling
    inputElement.classList.remove("valid");

    // Add invalid styling
    inputElement.classList.add("invalid");

}


// Function to clear an error message
function clearError(inputElement, errorElement) {

    // Clear custom validation error
    inputElement.setCustomValidity("");

    // Remove the error message
    errorElement.textContent = "";

    // Remove invalid styling
    inputElement.classList.remove("invalid");

    // Add valid styling
    inputElement.classList.add("valid");

}


// Function to validate username
function validateUsername() {

    // Clear previous custom validation error
    customUserNameInput.setCustomValidity("");

    // Check if username is empty or contains only spaces
    if (customUserNameInput.validity.valueMissing ||
        customUserNameInput.value.trim() === "") {

        showError(customUserNameInput, customUserNameError,
            "Username is required.");

        return false;

    }

    // Check minimum username length
    else if (customUserNameInput.validity.tooShort ||
        customUserNameInput.value.trim().length < customUserNameInput.minLength) {

        showError(customUserNameInput, customUserNameError,
            `Username must be at least ${customUserNameInput.minLength} characters long.`);

        return false;

    }

    // Clear error if username is valid
    else {

        clearError(customUserNameInput, customUserNameError);

        return true;

    }

}


// Function to validate email
function validateEmail() {

    // Clear previous custom validation error
    customEmailInput.setCustomValidity("");

    // Check if email is empty
    if (customEmailInput.validity.valueMissing) {

        showError(customEmailInput, customEmailError,
            "We need your email address to contact you!");

        return false;

    }

    // Check if email format is invalid
    else if (customEmailInput.validity.typeMismatch) {

        showError(customEmailInput, customEmailError,
            "Please enter a valid email address, for example, name@example.com.");

        return false;

    }

    // Clear error if email is valid
    else {

        clearError(customEmailInput, customEmailError);

        return true;

    }

}


// Function to validate password
function validatePassword() {

    // Clear previous custom validation error
    customPasswordInput.setCustomValidity("");

    // Check if password is empty
    if (customPasswordInput.validity.valueMissing) {

        showError(customPasswordInput, customPasswordError,
            "Password is required.");

        return false;

    }

    // Check minimum password length
    else if (customPasswordInput.validity.tooShort ||
        customPasswordInput.value.length < customPasswordInput.minLength) {

        showError(customPasswordInput, customPasswordError,
            `Password must be at least ${customPasswordInput.minLength} characters long.`);

        return false;

    }

    // Check password pattern
    else if (customPasswordInput.validity.patternMismatch) {

        showError(customPasswordInput, customPasswordError,
            "Password must include an uppercase letter, " +
            "a lowercase letter, and a number.");

        return false;

    }

    // Clear error if password is valid
    else {

        clearError(customPasswordInput, customPasswordError);

        return true;

    }

}


// Function to validate confirm password
function validateConfirmPassword() {

    // Clear previous custom validation error
    customConfirmInputPasswordInput.setCustomValidity("");

    // Check if confirm password is empty
    if (customConfirmInputPasswordInput.validity.valueMissing) {

        showError(customConfirmInputPasswordInput,
            customConfirmPasswordInputError,
            "Please confirm your password.");

        return false;

    }

    // Check if the original password is valid
    else if (!validatePassword()) {

        showError(customConfirmInputPasswordInput,
            customConfirmPasswordInputError,
            "Please enter a valid password before confirming it.");

        return false;

    }

    // Check if both passwords match
    else if (customConfirmInputPasswordInput.value !==
        customPasswordInput.value) {

        showError(customConfirmInputPasswordInput,
            customConfirmPasswordInputError,
            "Passwords do not match.");

        return false;

    }

    // Clear error if both passwords match
    else {

        clearError(customConfirmInputPasswordInput,
            customConfirmPasswordInputError);

        return true;

    }

}


// Validate username while typing
// customUserNameInput.addEventListener("input", function () {

//     validateUsername();

// });


// Validate username when leaving the field
customUserNameInput.addEventListener("blur", validateUsername)


// Validate email while typing
// customEmailInput.addEventListener("input", function () {

//     validateEmail();

// });


// Validate email when leaving the field
customEmailInput.addEventListener("blur", validateEmail)


// Validate password while typing
// customPasswordInput.addEventListener("input", function () {

//     validatePassword();

//     // Revalidate confirm password if already entered
//     if (customConfirmInputPasswordInput.value !== "") {

//         validateConfirmPassword();

//     }

// });


// Validate password when leaving the field
customPasswordInput.addEventListener("blur", function () {

    validatePassword();

    // Revalidate confirm password if already entered
    if (customConfirmInputPasswordInput.value !== "") {

        validateConfirmPassword();

    }

});


// Validate confirm password while typing
// customConfirmInputPasswordInput.addEventListener("input", function () {

//     validateConfirmPassword();

// });


// Validate confirm password when leaving the field
customConfirmInputPasswordInput.addEventListener("blur", validateConfirmPassword)


// Clear previous status messages when the form is edited
customForm.addEventListener("input", function () {

    // Clear previous success message
    successMessage.textContent = "";

    // Clear previous error summary
    errorSummary.textContent = "";

});


// Function to save username to localStorage
function saveUsername() {

    localStorage.setItem("username",
        customUserNameInput.value.trim());

}


// Function to retrieve saved username from localStorage
function loadUsername() {

    // Retrieve saved username
    const savedUsername = localStorage.getItem("username");

    // Pre-fill username if saved data exists
    if (savedUsername !== null) {

        customUserNameInput.value = savedUsername;

    }

}


// Function to reset registration form
function resetRegistrationForm() {

    // Reset all form fields
    customForm.reset()

    loadUsername()

    // Remove validation styling
    customUserNameInput.classList.remove("valid", "invalid")
    customEmailInput.classList.remove("valid", "invalid")
    customPasswordInput.classList.remove("valid", "invalid")
    customConfirmInputPasswordInput.classList.remove("valid", "invalid")

    // Clear custom validation errors
    customUserNameInput.setCustomValidity("")
    customEmailInput.setCustomValidity("")
    customPasswordInput.setCustomValidity("")
    customConfirmInputPasswordInput.setCustomValidity("")

    // Clear error messages
    customUserNameError.textContent = ""
    customEmailError.textContent = ""
    customPasswordError.textContent = ""
    customConfirmPasswordInputError.textContent = ""

    // Clear registration error summary
    errorSummary.textContent = "";

}

// Function to display a summary of validation errors
function showErrorSummary() {

    // Clear previous error summary
    errorSummary.textContent = "";

    // Create an array to store error messages
    const errors = [];

    // Add username error if invalid
    if (!customUserNameInput.validity.valid) {

        errors.push(customUserNameError.textContent);

    }

    // Add email error if invalid
    if (!customEmailInput.validity.valid) {

        errors.push(customEmailError.textContent);

    }

    // Add password error if invalid
    if (!customPasswordInput.validity.valid) {

        errors.push(customPasswordError.textContent);

    }

    // Add confirm password error if invalid
    if (!customConfirmInputPasswordInput.validity.valid) {

        errors.push(customConfirmPasswordInputError.textContent);

    }

    // Display summary if there are errors
    if (errors.length > 0) {

        // Create error summary heading
        const summaryHeading = document.createElement("p");

        summaryHeading.textContent =
            `Registration failed! Please correct the following ${errors.length} error(s):`;

        // Create an unordered list
        const errorList = document.createElement("ul");

        // Create a list item for each error message
        errors.forEach(function (error) {

            const listItem = document.createElement("li");

            listItem.textContent = error;

            errorList.appendChild(listItem);

        });

        // Append heading and list to error summary
        errorSummary.appendChild(summaryHeading);
        errorSummary.appendChild(errorList);

    }

}

// Handle registration form submission
customForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Clear previous success message
    successMessage.textContent = "";

    // Clear previous error summary
    errorSummary.textContent = "";

    // Perform final validation on all input fields
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    // Check overall form validity
    const isFormValid = customForm.checkValidity();

    // Check whether all fields are valid
    if (isFormValid &&
        isUsernameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid) {

        // Save username to localStorage
        saveUsername();

        // Reset registration form
        resetRegistrationForm();

        // Display success message
        successMessage.textContent = "Registration successful!";

    } else {

        // Display summary of all validation errors
        showErrorSummary();

        // Focus on the first invalid input field
        if (!isUsernameValid) {

            customUserNameInput.focus();

        } else if (!isEmailValid) {

            customEmailInput.focus();

        } else if (!isPasswordValid) {

            customPasswordInput.focus();

        } else if (!isConfirmPasswordValid) {

            customConfirmInputPasswordInput.focus();

        }

    }

});


// Initialize validation rules
initializeValidation();

// Load saved username when the page opens
loadUsername();