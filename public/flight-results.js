// flight_results.js
// Function to get query parameters from the URL
function getQueryParams() {
  var params = {};
  var queryString = window.location.search.substring(1); // Remove the "?" from the query string
  var pairs = queryString.split('&'); // Split into key-value pairs

  for (var i = 0; i < pairs.length; i++) {
      var pair = pairs[i].split('='); // Split each pair into key and value
      var key = pair[0];
      var value = pair[1] || ''; // Use empty string if value is undefined
      params[key] = value; // Store in params object
  }

  return params;
} 

// Function to display search results
function displaySearchResults() {
  var params = getQueryParams();
  var from = params.from || "Not specified";
  var to = params.to || "Not specified";
  var departureDate = params.departureDate || "Not specified";
  var returnDate = params.returnDate || "Not specified";

  // Display search criteria
  var searchCriteria = document.getElementById("searchCriteria");
  if (searchCriteria) {
      var criteriaHTML = "<p><strong>From:</strong> " + from + "</p>" +
                         "<p><strong>To:</strong> " + to + "</p>" +
                         "<p><strong>Departure Date:</strong> " + departureDate + "</p>";
      
      if (returnDate !== "Not specified") {
          criteriaHTML += "<p><strong>Return Date:</strong> " + returnDate + "</p>";
      }

      searchCriteria.innerHTML = criteriaHTML;
  }

  // Display flight results
  var flightResults = document.getElementById("flightResults");
  if (flightResults) {
      var flightHTML = '<div class="col-md-4 mb-4">' +
                       '<div class="card">' +
                       '<div class="card-body">' +
                       '<h5 class="card-title">' + from + ' → ' + to + '</h5>' +
                       '<p class="card-text">Departure: ' + departureDate + '</p>';

      if (returnDate !== "Not specified") {
          flightHTML += '<p class="card-text">Return: ' + returnDate + '</p>';
      }

      flightHTML += '<p class="card-text">Price: $450</p>' +
                    '<a href="contact.html" class="btn btn-primary">Book Now</a>'
                    '</div></div></div>';

      flightResults.innerHTML = flightHTML;
  }
}

// Run the function when the page loads
window.onload = displaySearchResults;
