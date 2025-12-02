let currUser = localStorage.getItem("currUser");
let users = JSON.parse(localStorage.getItem("users")) || [];
console.log(currUser)
if (!currUser) {
    window.location.href = "Login-signup/login.html";
}

currUser = JSON.parse(currUser);

// DOM elements
const emailField = document.getElementById("email");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const saveInfo = document.getElementById("save_Info");
const oldPassword = document.getElementById("oPassword");
const newPassword = document.getElementById("nPassword");
const confirmPassword = document.getElementById("confirmPassword");
const changePassword = document.getElementById("change-password");
const logout = document.getElementById("logout");
const errorBox = document.getElementById("error");

// Load user info in fields
emailField.value = currUser.email;
fname.value = currUser.fname || "";
lname.value = currUser.lname || "";

// Find user index inside users[]
let userIndex = users.findIndex(u => u.email === currUser.email);
console.log("userIndex is:",users[userIndex].pass)
console.log("userpass is:",currUser.password)
// If not found -> redirect
if (userIndex === -1) {
    errorBox.innerHTML = "User not found!";
    setTimeout(() => {
        window.location.href = "Login-signup/login.html";
    }, 1500);
}

// ------- SAVE PROFILE INFO -------
saveInfo.addEventListener("click", () => {
    users[userIndex].fname = fname.value;
    users[userIndex].lname = lname.value;

    currUser.fname = fname.value;
    currUser.lname = lname.value;

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currUser", JSON.stringify(currUser));

    errorBox.style.color = "green";
    errorBox.innerHTML = "Profile info updated successfully!";
});

// ------- CHANGE PASSWORD -------
changePassword.addEventListener("click", () => {

    if (
        oldPassword.value === "" ||
        newPassword.value === "" ||
        confirmPassword.value === ""
    ) {
        errorBox.innerHTML = "Please fill all password fields";
        return;
    }

    if (newPassword.value !== confirmPassword.value) {
        errorBox.innerHTML = "New passwords do not match";
        return;
    }

    if (oldPassword.value !== users[userIndex].pass) {
        errorBox.innerHTML = "Old password is incorrect";
        return;
    }

    users[userIndex].pass = newPassword.value;
    currUser.password = newPassword.value;

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currUser", JSON.stringify(currUser));

    errorBox.style.color = "green";
    errorBox.innerHTML = "Password updated successfully!";
});

// ------- LOGOUT -------
logout.addEventListener("click", () => {
    localStorage.removeItem("currUser");
    window.location.href = "Login-signup/login.html";
});
