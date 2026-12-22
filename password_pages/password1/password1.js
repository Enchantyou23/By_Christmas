
const passwordInput = document.getElementById("password-input");
const passwordButton = document.getElementById("password-button");

const correctPasswords = ["cat", "Cat"];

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
        showMessage("Access Granted", "Welcome to the next page!");

        setTimeout(() => {
            window.location.href = "../password2/password2.html";
        }, 2500);

    } else {
        showMessage("Do better bruh.", "That isn't quite right.");
        passwordInput.value = "";
    }
});
