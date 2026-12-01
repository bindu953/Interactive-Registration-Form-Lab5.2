# Lab 2: Interactive User Registration Form

## Project Overview

This project is an interactive user registration form developed using HTML, CSS, and JavaScript. The main purpose of this lab is to practice DOM manipulation, event handling, HTML5 form validation, the Constraint Validation API, and localStorage.

The application allows users to enter their username, email, password, and confirm password. It validates the input fields and displays custom error messages when the entered values do not meet the validation requirements.

After successful registration, the application saves the username in localStorage, clears all input fields, and displays a green success message. When the page is refreshed, the saved username is retrieved and automatically displayed in the username field.

## Features

- Interactive registration form with four input fields.
- Dynamic assignment of validation properties using JavaScript.
- Real-time validation using input event listeners.
- Validation when leaving an input field using blur events.
- Custom error messages using the Constraint Validation API.
- Red borders for invalid input fields.
- Green borders for valid input fields.
- Username and email validation.
- Email validation using a custom regular expression.
- Validation of email format using typeMismatch and patternMismatch.
- Password length and complexity validation.
- Password and confirm password matching.
- Validation of the original password before confirming it.
- Error summary below the Register button for invalid submissions.
- Automatic focus on the first invalid input field.
- Green success message after successful registration.
- Saving and retrieving the username using localStorage.
- Resetting all input fields and validation styles after successful registration.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Constraint Validation API
- Browser localStorage
- Git and GitHub
- Visual Studio Code

## Project Structure

```text
interactive-registration-form/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html`: Contains the registration form structure, input fields,
  error message spans, error summary, and success message.

- `style.css`: Contains the layout, input styling, button styling,
  validation borders, and message styling.

- `script.js`: Contains dynamic validation properties, validation
  functions, event listeners, form submission, error summary,
  and localStorage functionality.

- `README.md`: Contains project documentation, testing scenarios,
  and reflection answers.

## Validation Requirements

| Input Field | Validation Requirements |
|---|---|
| Username | Required, minimum 3 characters, and cannot contain only spaces. |
| Email | Required, must follow a valid email format and satisfy the custom regular expression pattern.  |
| Password | Required, minimum 8 characters, at least one uppercase letter, one lowercase letter, and one number. |
| Confirm Password | Required, original password must be valid, and both passwords must match. |

## How the Application Works

1. JavaScript selects the required DOM elements when the page loads.
2. The `initializeValidation()` function dynamically assigns validation
   properties such as `required`, `minLength`, and `pattern`.
3. The `loadUsername()` function retrieves the saved username from
   localStorage if one exists.
4. The user enters registration details into the form.
5. Each input field is validated and appropriate error messages
   are displayed.
6. When the Register button is clicked, all input fields are
   validated again.
7. If any field is invalid, individual error messages and an
   error summary are displayed.
8. The cursor automatically moves to the first invalid input field.
9. If all fields are valid, the username is saved in localStorage.
10. All input fields, error messages, and validation styles are cleared.
11. A green registration success message is displayed.
12. When the page is refreshed, the saved username is retrieved
    and displayed.

## JavaScript Functions

| Function | Description |
|---|---|
| `initializeValidation()` | Dynamically assigns validation properties to input fields. |
| `showError()` | Displays an error message, sets custom validity, and adds invalid styling. |
| `clearError()` | Clears error messages and custom validity and adds valid styling. |
| `validateUsername()` | Validates the username and its minimum length. |
| `validateEmail()` | Checks whether the email is empty, follows the built-in email format, and satisfies the custom regular expression pattern. |
| `validatePassword()` | Validates password length and complexity. |
| `validateConfirmPassword()` | Checks whether the original password is valid and both passwords match. |
| `showErrorSummary()` | Collects and displays validation errors during unsuccessful registration. |
| `saveUsername()` | Saves the username to localStorage. |
| `loadUsername()` | Retrieves the saved username from localStorage. |
| `resetRegistrationForm()` | Clears all input fields, validation messages, and validation styles. |

## How to Run the Application

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Enter the username, email, password, and confirm password.
5. Click the Register button.
6. Correct any validation errors displayed on the form.
7. Submit valid registration details.
8. Verify that the success message is displayed.
9. Refresh the browser to verify that the username is retrieved
   from localStorage.

## Testing and Validation

The following test cases are included to verify the functionality
of the application.

### 1. Username Validation

| Test Input | Expected Result |
|---|---|
| Empty username | Username is required. |
| Username containing only spaces | Username is required. |
| ab | Minimum length error is displayed. |
| ab with leading and trailing spaces | Minimum length error is displayed. |
| abc | Username is accepted. |
| student123 | Username is accepted. |

### 2. Email Validation

| Test Input | Expected Result |
|---|---|
| student@gmail | Invalid email pattern. |
| student@gmail.c | Invalid domain extension. |
| student@gmail.123 | Invalid domain extension. |
| student@@gmail.com | Invalid email format. |
| student@gmail..com | Invalid email format. |
| student123@gmail.com | Email is accepted. |

### 3. Password Validation

| Test Input | Expected Result |
|---|---|
| Empty password | Password is required. |
| 123 | Minimum length error is displayed. |
| Abc123 | Minimum length error is displayed. |
| 12345678 | Password pattern error is displayed. |
| hello123 | Password pattern error is displayed because an uppercase letter is missing. |
| HELLO123 | Password pattern error is displayed because a lowercase letter is missing. |
| HelloWorld | Password pattern error is displayed because a number is missing. |
| Hello123 | Password is accepted. |

### 4. Confirm Password Validation

| Password | Confirm Password | Expected Result |
|---|---|---|
| Hello123 | Empty | Please confirm your password. |
| Hello123 | Hello456 | Passwords do not match. |
| Hello123 | hello123 | Passwords do not match. |
| 123 | 123 | Original password is invalid. |
| 12345678 | 12345678 | Original password is invalid. |
| hello123 | hello123 | Original password is invalid. |
| Hello123 | Hello123 | Confirm password is accepted. |

### 5. Successful Registration Testing

The following sample values can be used to test successful registration.

| Input Field | Test Value |
|---|---|
| Username | himadanda |
| Email | bindu.953@gmail.com |
| Password | Hello123 |
| Confirm Password | Hello123 |

Expected results:

- All input fields pass validation.
- The username is saved in localStorage.
- All four input fields are cleared.
- Validation messages and borders are cleared.
- The error summary is removed.
- A green "Registration successful!" message is displayed.
- The saved username is retrieved when the page is refreshed.

### 6. Error Summary Testing

| Test Scenario | Expected Result |
|---|---|
| Submit an empty form | Error summary displays four errors. |
| Submit with one invalid field | Error summary displays one error. |
| Submit with multiple invalid fields | All corresponding errors are displayed. |
| Start correcting the input | Previous error summary is cleared. |
| Submit again with remaining errors | Updated error summary is displayed. |
| Submit valid registration details | Error summary disappears and the success message is displayed. |

### 7. Additional Edge Cases

- Submitting the form with all input fields empty.
- Entering a username containing only spaces.
- Entering a username with unnecessary leading and trailing spaces.
- Entering a password that satisfies the length requirement but
  does not satisfy the pattern requirement.
- Entering matching passwords that are both invalid.
- Changing the original password after entering the confirm password.
- Correcting invalid input and checking whether the error disappears.
- Submitting the form using the Enter key.
- Checking whether the cursor focuses on the first invalid input field.
- Checking whether validation styles are removed after form reset.
- Editing input fields after successful registration and verifying
  that the previous success message disappears.
- Refreshing the page to verify username persistence.
- Checking that passwords and email addresses are not stored
  in localStorage.

### 8. Limitations and Real-World Considerations

- Client-side validation can be bypassed by modifying HTML attributes
  or JavaScript using browser Developer Tools.
- Server-side validation is necessary for security in a real application.
- localStorage may be unavailable because of browser restrictions,
  privacy settings, or storage limits.
- Passwords and other sensitive information should not be stored
  in localStorage.
- This application is a front-end registration simulation and does
  not create actual user accounts.

## Local Storage

I used localStorage to save the username after successful registration.

The `saveUsername()` function uses `localStorage.setItem()` to store
the username.

The `loadUsername()` function uses `localStorage.getItem()` to retrieve
the saved username when the page loads.

I made sure to save the username before resetting the registration
form so that the entered username would not be lost.

Only the username is stored in localStorage. Email, password,
and confirm password are not stored.

### How to Verify localStorage

1. Complete a successful registration.
2. Open browser Developer Tools by pressing F12.
3. Select the Application tab.
4. Expand Local Storage.
5. Select the application's website address.
6. Verify that the username is stored.

Example:

| Key | Value |
|---|---|
| username | himadanda |

7. Refresh the browser and verify that the username field is
   automatically pre-filled.

## Reflection Questions

### 1. How did event.preventDefault() help in handling form submission?

I used `event.preventDefault()` inside the form's submit event listener
to prevent the browser from performing its default form submission
behavior.

Initially, I placed `event.preventDefault()` inside the condition
that checked whether the form was invalid. This caused a problem
because the success message was not displayed when all the inputs
were valid, and the page could refresh.

I solved this issue by moving `event.preventDefault()` to the
beginning of the submit event listener. This allowed me to handle
both valid and invalid submissions using JavaScript.

It helped me validate all input fields, display custom error
messages, show an error summary, save the username, reset the form,
and display a success message without refreshing the page.

### 2. What is the difference between using HTML5 validation attributes
and JavaScript-based validation? Why might you use both?

HTML5 validation attributes such as `required`, `minlength`,
`type`, and `pattern` provide built-in rules for checking whether
user input meets specific requirements.

In this project, instead of assigning all validation attributes
directly in HTML, I dynamically assigned properties such as
`required`, `minLength`, and `pattern` using the
`initializeValidation()` function in JavaScript.

I used the Constraint Validation API to check properties such as
`valueMissing`, `tooShort`, `typeMismatch`, and `patternMismatch`.

I also added a regular expression pattern to the email field
using JavaScript. Although HTML5 provides built-in email validation
through typeMismatch, it may accept email addresses without a
domain extension.

I used patternMismatch to enforce a more specific email format,
including the @ symbol, a domain name, and a domain extension
containing at least two letters.

This helped me understand how regular expressions can be combined
with the Constraint Validation API to provide additional control
over form validation.

JavaScript-based validation gave me more control over additional
requirements, such as checking usernames containing only spaces,
validating password matching, and displaying custom error messages.

Using both approaches helped me reuse the browser's built-in
validation functionality while providing more specific and
user-friendly feedback.

I also learned that client-side validation can be bypassed, so
server-side validation is necessary in a real application.

### 3. Explain how you used localStorage to persist and retrieve the
username. What are the limitations of localStorage for storing
sensitive data?

I created a `saveUsername()` function that uses
`localStorage.setItem()` to save the username after successful
registration. I used `trim()` to remove unnecessary spaces before
saving the username.

I also created a `loadUsername()` function that uses
`localStorage.getItem()` to retrieve the saved username and pre-fill
the username field when the page loads.

I made sure to save the username before resetting the form.
Although all input fields are cleared after successful registration,
the username remains in localStorage.

LocalStorage is useful for storing simple information, but it is
not suitable for sensitive data because the stored values can be
accessed through JavaScript and browser Developer Tools.

For this reason, I stored only the username and avoided storing
email addresses and passwords.

I also learned that localStorage may be unavailable due to browser
restrictions or storage limits. Handling these situations using
`try...catch` would be a useful future improvement.

### 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.

One challenge I faced was understanding the difference between
the `input` and `blur` events. The `input` event provides validation
while the user is typing, whereas the `blur` event validates the
input when the user leaves the field.

I also encountered an issue when passing validation functions to
event listeners. Initially, I included parentheses after the
function name, which caused the function to execute immediately
instead of waiting for the event.

I solved this by passing the function reference without parentheses.

Another challenge was validating the confirm password. Initially,
when I entered the same invalid value, such as 123, in both password
fields, the confirm password field was marked as valid even though
the original password did not satisfy the requirements.

I solved this by calling `validatePassword()` inside the
`validateConfirmPassword()` function before checking whether both
passwords matched.

I also revalidated the confirm password whenever the original
password changed and the confirm password field contained a value.

These changes helped me understand event handling, function
references, reusable functions, and dependent input validation.

### 5. How did you ensure that custom error messages were user-friendly
and displayed at the appropriate times?

I created reusable `showError()` and `clearError()` functions to
display and remove validation messages.

I used `setCustomValidity()` to set and clear custom validation
errors and `textContent` to display messages in the corresponding
span elements.

I made the error messages specific so that users could understand
what was wrong and how to correct their input.

For example, I displayed separate messages for an empty password,
a password that was too short, a password that did not meet the
pattern requirements, and passwords that did not match.

I used red borders for invalid inputs and green borders for valid
inputs to provide additional visual feedback.

I also added an error summary below the Register button. I used
an array to collect the validation messages and dynamically created
list items using `createElement()` and `appendChild()`.

During form submission, I validated all input fields and moved
the cursor to the first invalid field.

I cleared previous error summaries when the user started editing
the form. After successful registration, I displayed a green
success message and cleared all input fields and validation styles.

## Challenges Faced

- Understanding the Constraint Validation API.
- Dynamically assigning validation properties using JavaScript.
- Understanding the difference between function calls and
  function references.
- Understanding the difference between input and blur events.
- Preventing error messages from being cleared when inputs
  were still invalid.
- Displaying the success message without refreshing the page.
- Validating the original password before confirming it.
- Collecting individual validation messages into an error summary.
- Saving the username before resetting the registration form.
- Testing different valid and invalid input combinations.

## Future Improvements

If given more time, I would like to improve the application by:

- Adding a show and hide password feature.
- Handling localStorage errors using `try...catch`.
- Improving accessibility for users who use screen readers.
- Improving the responsive layout for smaller screens.
- Providing more detailed password validation feedback.
- Updating the error summary dynamically as users correct their inputs.
- Adding duplicate username checks in a real registration system.
- Implementing server-side validation and secure password storageb in a real application.

## Conclusion

This lab helped me understand how HTML, CSS, and JavaScript work
together to create an interactive registration form.

I gained more practice with DOM manipulation, event handling,
reusable functions, the Constraint Validation API, dynamic content
creation, and localStorage.

I also learned the importance of testing edge cases, displaying
clear validation messages, and organizing JavaScript code to make
it easier to understand and maintain.

Completing this project helped me improve my problem-solving and
debugging skills and gave me a better understanding of how
registration forms work in web applications.