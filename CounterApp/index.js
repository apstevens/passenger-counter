let saved = document.getElementById("saved");
let counted = document.getElementById("counted");

let count = 0;

function increment() {
    count += 1;
    counted.textContent = count;
}

function save() {
    let countString = count + " - ";
    saved.textContent = countString;
    counted.textContent = 0;
    count = 0;
}