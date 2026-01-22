// THEME MEMORY
const body = document.body;
const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
    body.classList.add("light");
}

toggle.onclick = () => {
    body.classList.toggle("light");
    localStorage.setItem("theme",
        body.classList.contains("light") ? "light" : "dark");
};

// TYPEWRITER
const text = ["Web Developer", "Software Engineer", "Freelancer"];
let i = 0, j = 0;
const typing = document.getElementById("typing");

function type() {
    if (j < text[i].length) {
        typing.innerHTML += text[i][j++];
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (j > 0) {
        typing.innerHTML = text[i].substring(0, --j);
        setTimeout(erase, 50);
    } else {
        i = (i + 1) % text.length;
        setTimeout(type, 300);
    }
}
type();

// SCROLL REVEAL
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});