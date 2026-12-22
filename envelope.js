(() => {
    const LETTER_PAGE = "letter.html";
    const yes = document.querySelector("#yes-button");
    if (!yes) return;
    let scene;

    yes.addEventListener("click", (event) => {
        event.preventDefault();
        if (scene) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.location.href = LETTER_PAGE;
            return;
        }

        scene = document.createElement("div");
        scene.className = "env-scene";
        scene.innerHTML = `
            <div class="envelope">
                <div class="env-paper">To my cute little penguin...</div>
                <div class="env-front"></div>
                <div class="env-flap"></div>
            </div>`;
        document.body.append(scene);

        const step = (name, ms) => setTimeout(() => scene.classList.add(name), ms);
        step("show", 50);
        step("open", 1700);
        step("rise", 2600);
        step("grow", 4200);
        setTimeout(() => window.location.href = LETTER_PAGE, 5100);
    });

    // Reset if she presses Back
    window.addEventListener("pageshow", (e) => {
        if (e.persisted && scene) { scene.remove(); scene = null; }
    });
})();
