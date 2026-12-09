let today = new Date().getDay();

let message = "";

if (today === 0) {
    message = "It's Sunday 🥲 — One day before DOOMMM!!";
} 
else if (today === 1) {
    message = "It's Monday 💻 — Time for Web Dev class!";
} 
else if (today === 2) {
    message = "It's Tuesday 😖 — grinding!";
} 
else if (today === 3) {
    message = "It's Wednesday 💻 — Time for Web Dev class!";
} 
else if (today === 4) {
    message = "It's Thursday 😖 — grinding!";
} 
else if (today === 5) {
    message = "It's Friday 🎉 — Finally the weekend!";
} 
else if (today === 6) {
    message = "It's Saturday 😴 — rot in bed!";
}

const dynamicText = document.getElementById("dynamicText");

if (dynamicText) {
    dynamicText.textContent = message;
}

if (today === 1 || today === 3) {
    logoColor = "rgb(255, 0, 0)";
}
else {
    logoColor = "rgb(0, 255, 0)";
}

let circle = document.getElementById('circle');
if (circle) {
    circle.style.fill = logoColor;
}


window.addEventListener("load", function () {
    let image2photo = document.getElementById("image2photo");
    if (!image2photo) return;

    let maxX = Math.max(0, window.innerWidth - image2photo.offsetWidth);
    let maxY = Math.max(0, window.innerHeight - image2photo.offsetHeight);

    image2photo.style.left = Math.random() * maxX + "px";
    image2photo.style.top = Math.random() * maxY + "px";
});
