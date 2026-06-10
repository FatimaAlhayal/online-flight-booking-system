// Redirect to Flight Results Page
document.getElementById("flightSearchForm").onsubmit = function (event) {
  event.preventDefault(); // Prevent form submission

  // Get input values
  var from = document.getElementById("from").value;
  var to = document.getElementById("to").value;
  var departureDate = document.getElementById("departureDate").value;
  var returnDate = document.getElementById("returnDate").value;

  // Validate inputs
  if (!from || !to || !departureDate) {
    alert("Please fill in all required fields.");
    return;
  }

  // Redirect to Flight Results Page
  window.location.href = "flight-results.html";
};