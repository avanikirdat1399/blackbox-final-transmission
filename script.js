const investigateButton = document.getElementById("investigateButton");
const terminal = document.getElementById("terminal");

investigateButton.addEventListener("click", function () {

    // Change button text while the system is "processing"
    investigateButton.innerHTML =
        "<span>INITIALIZING RECOVERY...</span><span class='button-arrow'>...</span>";

    // Prevent multiple clicks while loading
    investigateButton.disabled = true;


    // Small delay to make the recovery system feel realistic
    setTimeout(function () {

        // Show the hidden terminal
        terminal.classList.remove("hidden");


        // Change the button after recovery is complete
        investigateButton.innerHTML =
            "<span>RECOVERY SESSION ACTIVE</span><span class='button-arrow'>✓</span>";


        // Scroll smoothly to the terminal
        terminal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1200);

});