window.addEventListener("load", function() {
    document.getElementById("preloader").style.display = "none";
    document.getElementById("content").style.display = "block";
});

        // Show the popup when the page loads
window.onload = function () {
  setTimeout(() => {
    document.getElementById('popup').style.display = 'flex';
  }, 1000); // Delay popup by 1 second
};

// Close the popup
function closePopup() {
  document.getElementById('popup').style.display = 'none';
}

// Redirect to registration page
function redirectToRegister() {
  window.location.href = 'events.html'; // Replace with the actual URL of your registration page
}
