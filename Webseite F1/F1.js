
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const startBox = document.getElementById("startLights");
const lights = document.querySelectorAll("#startLights .light");

const columns = [
    [lights[0], lights[4]],
    [lights[1], lights[5]],
    [lights[2], lights[6]],
    [lights[3], lights[7]]
];

let colIndex = 0;

const interval = setInterval(() => {
    if (colIndex < columns.length) {
        columns[colIndex].forEach(light => light.classList.add("on"));
        colIndex++;
    } else {
        clearInterval(interval);

        const stripe1 = document.createElement("div");
        stripe1.classList.add("checkered-stripe", "first");
        startBox.appendChild(stripe1);

        const stripe2 = document.createElement("div");
        stripe2.classList.add("checkered-stripe", "second");
        startBox.appendChild(stripe2);

        setTimeout(() => {
            startBox.style.opacity = "0";
            startBox.style.pointerEvents = "none";
        }, 1000);
    }
}, 800);
