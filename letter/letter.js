const letter = document.querySelector("main");
const button = document.querySelector(".next-button");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Split the letter into hidden characters, keeping words whole
function prepare(element) {
    const chars = [];
    const text = element.textContent.trim().replace(/\s+/g, " ");
    element.textContent = "";

    text.split(" ").forEach((word, i) => {
        if (i > 0) element.append(" ");
        const wordSpan = document.createElement("span");
        wordSpan.className = "letter-word";
        for (const letterText of Array.from(word)) {
            const span = document.createElement("span");
            span.className = "letter-char";
            span.textContent = letterText;
            wordSpan.append(span);
            chars.push(span);
        }
        element.append(wordSpan);
    });
    return chars;
}

if (!reduceMotion) {
    const chars = [...letter.querySelectorAll("strong, p, blockquote")].flatMap(prepare);
    const quill = document.createElement("div");
    quill.className = "quill";
    quill.setAttribute("aria-hidden", "true");
    letter.append(quill);
    button.classList.add("waiting");

    let index = 0;
    let timer;

    function finish() {
        clearTimeout(timer);
        chars.forEach(c => c.classList.add("written"));
        quill.classList.add("done");
        button.classList.remove("waiting");
    }

    function write() {
        if (index >= chars.length) return finish();

        const char = chars[index++];
        char.classList.add("written");

        // Put the nib just after the newest letter
        const c = char.getBoundingClientRect();
        const m = letter.getBoundingClientRect();
        quill.style.transform =
            `translate(${c.right - m.left - 4}px, ${c.bottom - m.top - 70}px)`;

        if (c.bottom > window.innerHeight - 40) {
            window.scrollBy({ top: 120, behavior: "smooth" });
        }

        // Pause a little longer after punctuation
        const pause = /[.!?]/.test(char.textContent) ? 400 : 45;
        timer = setTimeout(write, pause);
    }

    // Tap the letter to show everything at once
    letter.addEventListener("click", finish, { once: true });

    document.fonts.ready.then(write);
}


button.addEventListener("click", () => {
    window.location.href = "fun.html";})