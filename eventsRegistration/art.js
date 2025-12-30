const tabs = [
    document.getElementById("first"),
    document.getElementById("second"),
    document.getElementById("third"),
    document.getElementById("fourth"),
    document.getElementById("fifth"),
    document.getElementById("sixth"),
    document.getElementById("seventh"),
    document.getElementById("eighth"),
    document.getElementById("ninth")
];

const texts = [
    document.getElementById("firstText"),
    document.getElementById("secondText"),
    document.getElementById("thirdText"),
    document.getElementById("fourthText"),
    document.getElementById("fifthText"),
    document.getElementById("sixthText"),
    document.getElementById("seventhText"),
    document.getElementById("eighthText"),
    document.getElementById("ninthText")
];

tabs.forEach((tab, index) => {
    tab.addEventListener("click", function() {
        // Reset all tabs
        tabs.forEach((t) => {
            t.style.background = "none";
            t.style.border = "none";
        });

        // Set the clicked tab's styles
        tab.style.background = "green";
        tab.style.border = "1px solid white";
        tab.style.transition = "0.5s";
        
        // Optionally show the corresponding text (if needed)
        texts.forEach((text) => text.style.display = "none");
        texts[index].style.display = "block"; // Show only the selected text
    });
});
