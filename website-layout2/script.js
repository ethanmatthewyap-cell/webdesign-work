function getInputValue() {
    let inputVal = document.getElementById("myInput").value;
    let search = inputVal.trim().toLowerCase();

    let sections = document.querySelectorAll("#iOS, #Android, #HarmonyOS");

    if (sections.length === 0) {
        if (search) {
            window.location.href = "index.html?search=" + encodeURIComponent(search);
        }
        return;
    }

    document.querySelector(".news-content > h2").style.display =
    search ? "none" : "";
    document.querySelector(".sidebar").style.display =
    search ? "none" : "";
    document.querySelector(".slideshow").style.display =
    search ? "none" : "";
    

    let found=0;
    sections.forEach(function(section) {
        let sectionId = section.id.toLowerCase();
        if (sectionId.includes(search)) {
            section.style.display = "";
            found++;
        } else {
            section.style.display = "none";
        }
    });

    let message = document.getElementById("no-results");
    if (!message) {
        message = document.createElement("p");
        message.id = "no-results";
        document.getElementById("container").prepend(message);
    }

    if (found === 0) {
        message.textContent = "No results found.\"" + inputVal + "\"";
    }else {
        message.textContent = "";
    }
}

 document.getElementById("myInput").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            getInputValue();
        }
    });

let params = new URLSearchParams(window.location.search);
let searchFromURL = params.get("search");
if (searchFromURL) {
    document.getElementById("myInput").value = searchFromURL;
    getInputValue();
}



let menuButton = document.querySelector(".nav-header button");
let siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
    menuButton.addEventListener("click", function() {
        let isOpen = siteNav.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
}

document.getElementById("myInput").addEventListener("keydown", function(event){
    if (event.key === "Enter") {
        getInputValue();

        if (siteNav && siteNav.classList.contains("is-open")) {
            siteNav.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    }
})



let images = [
    {
        src: "images/iOSlogo.jpg",
        srcset: "images/iOSlogo.jpg 1x, images/iOSlogo1.jpg 2x"
    },
    {
        src: "images/Androidlogo.jpg",
        srcset: "images/Androidlogo.jpg 1x, images/Androidlogo1.jpg 2x"
    },
    {
        src: "images/harmonyoslogo.jpg",
        srcset: "images/harmonyoslogo.jpg 1x, images/harmonyoslogo1.jpg 2x"
    }
];

let slideshow = document.getElementById("slideshow");
let currentImageIndex = Math.floor(Math.random() * images.length);

function showImage() {
    if (!slideshow) return;
    slideshow.innerHTML = '<img src="' + images[currentImageIndex].src + '" srcset="' + images[currentImageIndex].srcset + '" alt="Mobile operating system logo">';
}

function nextImage() {
  if (!slideshow) return;

  currentImageIndex = (currentImageIndex + 1) % images.length;
  showImage();
}

function previousImage() {
    if (!slideshow) return;

    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    showImage();
}

let nextButton = document.getElementById("next");
let previousButton = document.getElementById("prev");

if (nextButton) {
    nextButton.addEventListener("click", nextImage);
}
if (previousButton) {
    previousButton.addEventListener("click", previousImage);
}

showImage();

let colorModeButton = document.querySelector("#color-mode-button");
let colorModeLabel = document.querySelector("#color-mode-label");
let pageBody = document.querySelector("body");

if (localStorage.getItem("colorMode") === "dark") {
    pageBody.classList.add("dark-mode");
    colorModeLabel.textContent = "Light Mode";
}

function toggleColorMode() {
    pageBody.classList.toggle("dark-mode");
    
    localStorage.setItem(
    "colorMode", pageBody.classList.contains("dark-mode") ? "dark" : "light"
    );

    if (pageBody.classList.contains("dark-mode")) {
        colorModeLabel.textContent = "Light Mode";
    } else {
        colorModeLabel.textContent = "Dark Mode";
    }
}
colorModeButton.addEventListener("click", toggleColorMode);