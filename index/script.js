const noButton = document.getElementById("no-button");
const question = document.getElementById("question");
const messages = [
    "Are you sure? 🥺",
    "Nah man really?",
    "Really? :(((((",
    "KISS MEEEEE",
    "aww :("
];


noButton.addEventListener("mouseenter", (event) => {

    const rect = noButton.getBoundingClientRect();

    // Centre of button
    const buttonX = rect.left + rect.width / 2;
    const buttonY = rect.top + rect.height / 2;

    // Direction away from cursor
    let dx = buttonX - event.clientX;
    let dy = buttonY - event.clientY;

    // Normalise direction
    const distance = Math.sqrt(dx * dx + dy * dy);

    dx /= distance;
    dy /= distance;

    // Movement distance
    const moveDistance = 150;

    noButton.style.transform =
        `translate(${dx * moveDistance}px, ${dy * moveDistance}px)`;

});


noButton.addEventListener("click", function(){
    const randomIndex = Math.floor(Math.random() * messages.length);

    question.textContent = messages[randomIndex];

    setTimeout(function(){
        question.textContent = "Will u be my Christmas date?";
    }, 2000);
});