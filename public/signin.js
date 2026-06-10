// signin.js

// jQuery Document Ready (from Chapter 8)
$(document).ready(function () {
    // Form Submission Handler
    $("#signinForm").submit(function (event) {
      event.preventDefault(); // Prevent form submission
  
      // Get input values
      var email = $("#email").val();
      var password = $("#password").val();
  
      // Reset error messages
      $("#emailError").text("");
      $("#passwordError").text("");
  
      // Email validation using regular expressions (from Chapter 7)
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        $("#emailError").text("Please enter a valid email address.");
        return;
      }
  
      // Password validation (from Chapter 7)
      if (password.length < 6) {
        $("#passwordError").text("Password must be at least 6 characters long.");
        return;
      }
  
      // If validation passes
      alert("Sign In Successful!");
      window.location.href = "home.html";
    });

  });