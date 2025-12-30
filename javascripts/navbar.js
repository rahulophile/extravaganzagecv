const menuButton = document.getElementById("openMenu");
const sidebar = document.querySelector(".sidebar");
menuButton.addEventListener("click", function () {
  sidebar.style.visibility = "visible";
  menuButton.style.visibility = "hidden";
  sidebar.style.left = "0px";
});

const closeMenuButton = document.getElementById("closeMenu");
closeMenuButton.addEventListener("click", function () {
  sidebar.style.visibility = "hidden";
  menuButton.style.visibility = "visible";
  sidebar.style.left = "-100vw";
});

const body = document.querySelector("body");
const eventsPage = document.getElementById("eventsPage");

const homebtn = document.getElementById("homebtnn");
const otherli = document.querySelector(".lis");
otherli.addEventListener("click", function(){
    homebtn.style.display = "block";
});
homebtn.addEventListener("click", function(){
    homebtn.style.display = "none";
});

// Set the date we're counting down to
const countdownDate = new Date('November 23, 2024 10:00:00').getTime();

// Update the countdown every 1 second
const interval = setInterval(() => {
    // Get current date and time
    const now = new Date().getTime();

    // Calculate the distance between now and the countdown date
    const distance = countdownDate - now;

    // Time calculations for days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the respective elements
    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

    // If the countdown is over, display a message and stop the timer
    if (distance < 0) {
        clearInterval(interval);
        document.querySelector('.timer').innerHTML = "<p>Countdown Finished!</p>";
    }
}, 1000);