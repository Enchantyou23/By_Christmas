
const passwordInput = document.getElementById("password-input");
const passwordButton = document.getElementById("password-button");

const correctPasswords = ["10", "ten", "Ten", "TEN", "10 times", "ten times", "Ten times", "TEN TIMES", "10 TIMES"];

function showMessage(title, text) {
    const overlay = document.createElement("div");
    const popup = document.createElement("div");

    // Overlay styling
    Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "rgba(243, 242, 243, 0.85)",
        backdropFilter: "blur(5px)",
        zIndex: "9999"
    });

    // Popup styling
    Object.assign(popup.style, {
        background: "var(--paper)",
        border: "2px solid var(--gold)",
        borderRadius: "14px",
        padding: "35px",
        width: "min(85%, 400px)",
        textAlign: "center"
    });

    // Create heading and message
    const heading = document.createElement("h1");
    heading.textContent = title;
    heading.style.cssText =
        "font-family: 'Dancing Script', cursive; color: var(--wine);";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    paragraph.style.color = "var(--ink)";

    // Assemble popup
    popup.append(heading, paragraph);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Automatically remove popup
    setTimeout(() => overlay.remove(), 2500);
}

// Password validation
passwordButton.addEventListener("click", function() {
    const enteredPassword = passwordInput.value.trim();

    if (correctPasswords.includes(enteredPassword)) {
        showMessage("Good job! Next trial...");

    passwordButton.disabled = true;        // no double clicks
    setTimeout(openEnvelope, 2500);        // after "Good job!"

    } else {
        showMessage("You know me better than that!!! >:((");
        passwordInput.value = "";
    }
});

function openEnvelope() {
    const scene = document.createElement("div");
    scene.className = "env-scene";
    scene.innerHTML = `
        <div class="envelope">
            <div class="env-paper">To my cute little penguin...</div>
            <div class="env-front"></div>
            <div class="env-flap"></div>
        </div>`;
    document.body.append(scene);

    const step = (name, ms) => setTimeout(() => scene.classList.add(name), ms);
    step("show", 50);     // fade in
    step("open", 1700);   // flap opens
    step("rise", 2600);   // letter slides up
    step("grow", 4200);   // letter zooms

    setTimeout(() => window.location.href = "../../letter/letter.html", 5100);
};