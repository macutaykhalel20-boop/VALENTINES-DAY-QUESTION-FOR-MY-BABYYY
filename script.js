// script.js

let typedCommand = "";

// Function to handle button click events
function selectOption(option) {
    if (option === 'yes') {
        flashRainbowColors(function () {
            document.getElementById('question').style.display = 'none';
            displayCatHeart();
        });
    } else if (option === 'no') {
        document.getElementById('no-button').innerText = 'You sure?';

        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2;
        yesButton.style.fontSize = newSize + 'px';
    }
}

// 🌈 Rainbow effect
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;

    var interval = setInterval(function () {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function () {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) callback();
    }, 2000);
}

// 🐱 Show cat
function displayCat() {
    var imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = '';

    var catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';

    imageContainer.appendChild(catImage);
}

// 💖 Show cat heart
function displayCatHeart() {
    var imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = '';

    var catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif';
    catHeartImage.alt = 'Cat Heart';

    imageContainer.appendChild(catHeartImage);
    document.getElementById('options').style.display = 'none';
}

// ⌨️ SECRET TEXT COMMANDS
document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        checkCommand(typedCommand.toLowerCase());
        typedCommand = "";
    } else if (e.key === 'Backspace') {
        typedCommand = typedCommand.slice(0, -1);
    } else if (e.key.length === 1) {
        typedCommand += e.key;
    }
});

function checkCommand(command) {
    if (command.includes('http://valentines')) {
        selectOption('yes');
    }

    if (command.includes('http://tulips')) {
        flashRainbowColors();
    }

    if (command.includes('http://iloveyou')) {
        document.getElementById('question').style.display = 'none';
        displayCatHeart();
    }
}

// Start page
displayCat();
