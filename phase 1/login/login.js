const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginBtn.classList.add("active");

loginBtn.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");
});

signupBtn.addEventListener("click", () => {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");
});

const forgotPasswordLink = document.getElementById("forgotPasswordLink");
forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Password reset link has been sent to your email!");
});

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    let valid = true;

    if (email.value.trim() === "") {
        setError(email, "Email is required");
        valid = false;
    } else {
        clearError(email);
    }

    if (password.value.trim() === "") {
        setError(password, "Password is required");
        valid = false;
    } else {
        clearError(password);
    }

    if (valid) {
        alert("Login Successful");
    }
});
signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("signupUsername");
    const email = document.getElementById("signupEmail");
    const password = document.getElementById("signupPassword");

    let valid = true;

    if (username.value.trim() === "") {
        setError(username, "Username required");
        valid = false;
    } else {
        clearError(username);
    }

    if (email.value.trim() === "") {
        setError(email, "Email required");
        valid = false;
    } else {
        clearError(email);
    }

    if (password.value.length < 6) {
        setError(password, "Password must be 6+ characters");
        valid = false;
    } else {
        clearError(password);
    }

    if (valid) {
        alert("Signup Successfuls");
    }
});
function setError(input, message) {
    const small = input.parentElement.querySelector("small");
    small.innerText = message;
}

function clearError(input) {
    const small = input.parentElement.querySelector("small");
    small.innerText = "";
}
