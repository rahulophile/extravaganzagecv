const tab1 = document.getElementById("first");
const tab2 = document.getElementById("second");
const tab3 = document.getElementById("third");

const text1 = document.getElementById("firstText");
const text2 = document.getElementById("secondText");
const text3 = document.getElementById("thirdText");

tab1.addEventListener("click", function(){
    tab1.style.background = "green";
    tab1.style.border = "1px solid white";
    tab1.style.transition = "0.5s";
    tab2.style.background = "none";
    tab3.style.background = "none";
    tab2.style.border = "none";
    tab3.style.border = "none";
});
tab2.addEventListener("click", function(){
    tab2.style.background = "green";
    tab2.style.border = "1px solid white";
    tab2.style.transition = "0.5s";
    tab3.style.background = "none";
    tab1.style.background = "none";
    tab3.style.border = "none";
    tab1.style.border = "none";
});
tab3.addEventListener("click", function(){
    tab3.style.background = "green";
    tab3.style.border = "1px solid white";
    tab3.style.transition = "0.5s";
    tab1.style.background = "none";
    tab2.style.background = "none";
    tab1.style.border = "none";
    tab2.style.border = "none";
});

document.querySelectorAll('.descChild1 li').forEach((item, index) => {
    item.addEventListener('click', () => {
        // Hide all paragraphs
        document.querySelectorAll('.descChild2 p').forEach(p => {
            p.classList.remove('show');
            p.style.display = 'none'; // Ensure paragraphs are hidden
        });

        // Show the corresponding paragraph
        const para = document.getElementById(`${item.id}Text`);
        para.style.display = 'block'; // Make it block-level
        para.classList.add('show'); // Add animation class

    });
});



