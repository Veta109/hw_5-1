function randomNum(min, max) {
    return Math.floor(Math.random() * (max + 1 - min) + min);
}

function randomColor() {
    let r = randomNum(0, 255);
    let g = randomNum(0, 255);
    let b = randomNum(0, 255);
    return `rgb(${g}, ${r}, ${b})`;
}

function randomDeg() {
    return `${randomNum(0, 360)}deg`;
}

let fills = document.querySelectorAll(".fill");
for (let i = 0; i < fills.length; i++) {
    let element = fills[i];
    element.addEventListener("click", () => {
        let bg = randomColor();
        element.style.background = bg;
        body.style.background = bg;
    });
}

let grads = document.querySelectorAll(".grad");
for (let i = 0; i < grads.length; i++) {
    let element = grads[i];
    element.addEventListener("click", () => {
        let grad = `linear-gradient(${randomDeg()},`;
        let num = randomNum(2, 4);
        for (let i = 0; i < (num - 1); i++) {
            grad += `${randomColor()},`;
        }
        grad += `${randomColor()})`;

        element.style.background = grad;
        body.style.background = grad;
    });
}

let items = document.querySelectorAll(".item");
let clear = document.querySelector(".clear");
clear.addEventListener("click", () => {
    items.forEach(item => {
        item.style.background = "#fff";
    });
    body.style.background = "#fff";
});