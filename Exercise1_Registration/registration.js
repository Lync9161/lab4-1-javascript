const user = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",

    validateName: function() {
        if (this.name.trim() === "") {
            alert("Error: Name field cannot be empty.");
            return false;
        }
        return true;
    },

    validateEmail: function() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(this.email.trim())) {
            alert("Error: Please enter a valid email address.");
            return false;
        }
        return true;
    },

    validatePassword: function() {
        if (this.password.length < 6) {
            alert("Error: Password must be at least 6 characters long.");
            return false;
        }
        return true;
    },

    validateConfirmPassword: function() {
        if (this.confirmPassword !== this.password || this.confirmPassword === "") {
            alert("Error: Confirm Password does not match Password.");
            return false;
        }
        return true;
    }
};

document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    user.name = document.getElementById("name").value;
    user.email = document.getElementById("email").value;
    user.password = document.getElementById("password").value;
    user.confirmPassword = document.getElementById("confirmPassword").value;

    if (
        user.validateName() &&
        user.validateEmail() &&
        user.validatePassword() &&
        user.validateConfirmPassword()
    ) {
        alert("Registration successful!\nWelcome, " + user.name + "!");
        this.reset();
    }
});
