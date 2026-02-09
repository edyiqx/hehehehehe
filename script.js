// script.js

let noClickCount = 0;
let musicStarted = false;

// Try to start music immediately when page loads
window.addEventListener("load", function () {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    audio.volume = 0.35;

    audio.play().then(() => {
        musicStarted = true;
    }).catch(() => {
        // Autoplay blocked — will start on first interaction
        console.log("Autoplay blocked. Will start on click.");
    });
});

function startMusicIfNeeded() {
    if (musicStarted) return;

    const audio = document.getElementById("bg-music");
    if (!audio) return;

    audio.volume = 0.35;

    audio.play().then(() => {
        musicStarted = true;
    }).catch(() => {});
}

function selectOption(option) {
    startMusicIfNeeded();

    if (option === 'yes') {
        document.getElementById('question').innerText =
            "YAYAY see you on the 14th ;)";

        displayCatHeart();

    } else if (option === 'no') {
        changeNoButtonText();
        growYesButton();
    }
}

function displayMocha() {
    var imageContainer = document.getElementById('image-container');
    var mochaImage = new Image();
    mochaImage.src = 'mocha.gif';
    mochaImage.alt = 'Mocha';

    mochaImage.onload = function () {
        imageContainer.appendChild(mochaImage);
    };
}

function displayCatHeart() {
    document.getElementById('image-container').innerHTML = '';

    var imageContainer = document.getElementById('image-container');
    var catHeartImage = new Image();
    catHeartImage.src = 'catheart.gif';
    catHeartImage.alt = 'Cat Heart';

    catHeartImage.onload = function () {
        imageContainer.appendChild(catHeartImage);
        document.getElementById('options').style.display = 'none';
    };
}

function changeNoButtonText() {
    const noButton = document.getElementById('no-button');

    const texts = [
        "Give me a second chance :(",
        "Are you sure?",
        "Really sure?",
        "You have to click YES btw",
        "Think again 😭",
        "Last chance!",
        "I lied, but please </3",
        ";-;",
        "cmon...",
        "think of everything we've been through",
        "i would treat you better than any other man",
        "im forcing you to say yes"
    ];

    noButton.innerText = texts[noClickCount % texts.length];
    noClickCount++;
}

function growYesButton() {
    const yesButton = document.getElementById('yes-button');
    const currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );
    yesButton.style.fontSize = currentSize * 1.3 + "px";
}

// Display the cat.gif initially
displayMocha();