function validateForm() {
    let valid = true;

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const state = document.getElementById("state").value.trim();
    const gender = document.getElementById("gender").value.trim().toLowerCase();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();

    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required.";
        valid = false;
    }

    if (address === "") {
        document.getElementById("addressError").textContent = "Address is required.";
        valid = false;
    }

    if (city === "") {
        document.getElementById("cityError").textContent = "City is required.";
        valid = false;
    }

    if (state === "") {
        document.getElementById("stateError").textContent = "State is required.";
        valid = false;
    }

    if (gender === "") {
        document.getElementById("genderError").textContent = "Gender is required.";
        valid = false;
    } 
    else if (gender !== "male" && gender !== "female") {
        document.getElementById("genderError").textContent = "Enter only 'Male' or 'Female'.";
        valid = false;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter a valid 10-digit mobile number.";
        valid = false;
    }

    const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email address.";
        valid = false;
    }

    if (valid) {
        document.getElementById("studentForm").style.display = "none";
        document.getElementById("successMessage").style.display = "block";
    }

    return false; 
}
