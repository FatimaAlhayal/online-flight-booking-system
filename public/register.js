// jQuery Document Ready
$(document).ready(function () {
  // Form Submission Handler
  $("#registerForm").submit(function (event) {
    event.preventDefault(); // Prevent form submission

    // Get input values
    var name = $("#name").val();
    var email = $("#email").val();
    var password = $("#password").val();
    var confirmPassword = $("#confirmPassword").val();

    // Reset error messages
    $("#nameError").text("");
    $("#emailError").text("");
    $("#passwordError").text("");
    $("#confirmPasswordError").text("");


    // Email validation using regular expressions
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      $("#emailError").text("Please enter a valid email address.");
      return;
    }

    // Password validation
    if (password.length < 6) {
      $("#passwordError").text("Password must be at least 6 characters long.");
      return;
    }

    // Confirm Password validation
    if (password !== confirmPassword) {
      $("#confirmPasswordError").text("Passwords do not match.");
      return;
    }

    alert("Registration Successful!");
    window.location.href = "signin.html";
  });

});