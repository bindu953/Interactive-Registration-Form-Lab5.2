// Lab 2: Interactive User Registration Form

// Select input fields
const userNameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const emailInput = document.getElementById("email");

// Select error message elements
const userNameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const emailError = document.getElementById("emailError");

// Select success message element
const successMessage = document.getElementById("successMessage");

// Select error summary element
const errorSummary = document.getElementById("errorSummary");

// Select the registration form
const registrationForm = document.getElementById("registrationForm");


// Function to assign validation properties to input fields
function initializeValidation() {

    // Assign validation properties to username
    userNameInput.required = true;
    userNameInput.minLength = 3;

    // Assign validation properties to email
    emailInput.required = true;
    // Assign email validation pattern
    emailInput.pattern = "[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}";


    // Assign validation properties to password
    passwordInput.required = true;
    passwordInput.minLength = 8;
    passwordInput.pattern = "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}";

    // Assign validation properties to confirm password
    confirmPasswordInput.required = true;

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
    userNameInput.setCustomValidity("");

    // Check if username is empty or contains only spaces
    if (userNameInput.validity.valueMissing ||
        userNameInput.value.trim() === "") {

        showError(userNameInput, userNameError,
            "Username is required.");

        return false;

    }

    // Check minimum username length
    else if (userNameInput.validity.tooShort ||
        userNameInput.value.trim().length < userNameInput.minLength) {

        showError(userNameInput, userNameError,
            `Username must be at least ${userNameInput.minLength} characters long.`);

        return false;

    }

    // Clear error if username is valid
    else {

        clearError(userNameInput, userNameError);

        return true;

    }

}


// Function to validate email
function validateEmail() {

    // Clear previous custom validation error
    emailInput.setCustomValidity("");

    // Check if email is empty
    if (emailInput.validity.valueMissing) {

        showError(emailInput, emailError,
            "We need your email address to contact you!");

        return false;

    }

    // Check if email format is invalid
    else if (emailInput.validity.typeMismatch) {

        showError(emailInput, emailError,
            "Please enter a valid email address, for example, name@example.com.");

        return false;

    }

    // Check email regular expression pattern
    else if (emailInput.validity.patternMismatch) {

        showError(emailInput, emailError,
            "Email must follow a valid format, such as name@example.com.");

        return false;

    }

    // Clear error if email is valid
    else {

        clearError(emailInput, emailError);

        return true;

    }

}


// Function to validate password
function validatePassword() {

    // Clear previous custom validation error
    passwordInput.setCustomValidity("");

    // Check if password is empty
    if (passwordInput.validity.valueMissing) {

        showError(passwordInput, passwordError,
            "Password is required.");

        return false;

    }

    // Check minimum password length
    else if (passwordInput.validity.tooShort ||
        passwordInput.value.length < passwordInput.minLength) {

        showError(passwordInput, passwordError,
            `Password must be at least ${passwordInput.minLength} characters long.`);

        return false;

    }

    // Check password pattern
    else if (passwordInput.validity.patternMismatch) {

        showError(passwordInput, passwordError,
            "Password must include an uppercase letter, " +
            "a lowercase letter, and a number.");

        return false;

    }

    // Clear error if password is valid
    else {

        clearError(passwordInput, passwordError);

        return true;

    }

}


// Function to validate confirm password
function validateConfirmPassword() {

    // Clear previous custom validation error
    confirmPasswordInput.setCustomValidity("");

    // Check if confirm password is empty
    if (confirmPasswordInput.validity.valueMissing) {

        showError(confirmPasswordInput,
            confirmPasswordError,
            "Please confirm your password.");

        return false;

    }

    // Check if the original password is valid
    else if (!validatePassword()) {

        showError(confirmPasswordInput,
            confirmPasswordError,
            "Please enter a valid password before confirming it.");

        return false;

    }

    // Check if both passwords match
    else if (confirmPasswordInput.value !==
        passwordInput.value) {

        showError(confirmPasswordInput,
            confirmPasswordError,
            "Passwords do not match.");

        return false;

    }

    // Clear error if both passwords match
    else {

        clearError(confirmPasswordInput,
            confirmPasswordError);

        return true;

    }

}


// Validate username while typing
// customUserNameInput.addEventListener("input", function () {

//     validateUsername();

// });


// Validate username when leaving the field
userNameInput.addEventListener("blur", validateUsername)


// Validate email while typing
// customEmailInput.addEventListener("input", function () {

//     validateEmail();

// });


// Validate email when leaving the field
emailInput.addEventListener("blur", validateEmail)


// Validate password while typing
// customPasswordInput.addEventListener("input", function () {

//     validatePassword();

//     // Revalidate confirm password if already entered
//     if (customConfirmInputPasswordInput.value !== "") {

//         validateConfirmPassword();

//     }

// });


// Validate password when leaving the field
passwordInput.addEventListener("blur", function () {

    validatePassword();

    // Revalidate confirm password if already entered
    if (confirmPasswordInput.value !== "") {

        validateConfirmPassword();

    }

});


// Validate confirm password while typing
// customConfirmInputPasswordInput.addEventListener("input", function () {

//     validateConfirmPassword();

// });


// Validate confirm password when leaving the field
confirmPasswordInput.addEventListener("blur", validateConfirmPassword)


// Clear previous status messages when the form is edited
registrationForm.addEventListener("input", function () {

    // Clear previous success message
    successMessage.textContent = "";

    // Clear previous error summary
    errorSummary.textContent = "";

});


// Function to save username to localStorage
function saveUsername() {

    localStorage.setItem("username",
        userNameInput.value.trim());

}


// Function to retrieve saved username from localStorage
function loadUsername() {

    // Retrieve saved username
    const savedUsername = localStorage.getItem("username");

    // Pre-fill username if saved data exists
    if (savedUsername !== null) {

        userNameInput.value = savedUsername;

    }

}


// Function to reset registration form
function resetRegistrationForm() {

    // Reset all form fields
    registrationForm.reset()

    loadUsername()

    // Remove validation styling
    userNameInput.classList.remove("valid", "invalid")
    emailInput.classList.remove("valid", "invalid")
    passwordInput.classList.remove("valid", "invalid")
    confirmPasswordInput.classList.remove("valid", "invalid")

    // Clear custom validation errors
    userNameInput.setCustomValidity("")
    emailInput.setCustomValidity("")
    passwordInput.setCustomValidity("")
    confirmPasswordInput.setCustomValidity("")

    // Clear error messages
    userNameError.textContent = ""
    emailError.textContent = ""
    passwordError.textContent = ""
    confirmPasswordError.textContent = ""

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
    if (!userNameInput.validity.valid) {

        errors.push(userNameError.textContent);

    }

    // Add email error if invalid
    if (!emailInput.validity.valid) {

        errors.push(emailError.textContent);

    }

    // Add password error if invalid
    if (!passwordInput.validity.valid) {

        errors.push(passwordError.textContent);

    }

    // Add confirm password error if invalid
    if (!confirmPasswordInput.validity.valid) {

        errors.push(confirmPasswordError.textContent);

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
registrationForm.addEventListener("submit", function (event) {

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
    const isFormValid = registrationForm.checkValidity();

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

            userNameInput.focus();

        } else if (!isEmailValid) {

            emailInput.focus();

        } else if (!isPasswordValid) {

            passwordInput.focus();

        } else if (!isConfirmPasswordValid) {

            confirmPasswordInput.focus();

        }

    }

});


// Initialize validation rules
initializeValidation();

// Load saved username when the page opens
loadUsername();