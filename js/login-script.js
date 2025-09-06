// LOGIN PAGE
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navigation');
    const menuButton = document.querySelector('.hamburger-menu');

    menuButton.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});

function validateAll(event) {
    event.preventDefault();
    const form = document.getElementById("login");
    const email = document.getElementById("email");
    const username = document.getElementById("username");
    const password = document.getElementById("pass");
    const confirmPass = document.getElementById("passConfirm");
    const phonenumber = document.getElementById("number");
    const check = document.getElementById("checklist");

    let isValid = true;
    let errorMessage = '';

    if (username.value.trim() === "" ||
        email.value.trim() === "" ||
        password.value.trim() === "" ||
        confirmPass.value.trim() === "" ||
        phonenumber.value.trim() === "") {
        errorMessage = "Fields can't be empty";
        isValid = false;
    } else if (!email.value.endsWith("@gmail.com")) {
        errorMessage = "Email must end with @gmail.com";
        isValid = false;
    } else if (password.value !== confirmPass.value) {
        errorMessage = "Confirmed password must be the same as password";
        isValid = false;
    } else if (isNaN(phonenumber.value)) {
        errorMessage = "Phone number must be in numbers";
        isValid = false;
    } else if (!check.checked) {
        errorMessage = "You must agree with the terms and services";
        isValid = false;
    }

    if (isValid) {
        window.location.href = "homePageLogin.html";
    } else {
        alert(errorMessage);
    }
}

document.getElementById('login').addEventListener('submit', validateAll);

