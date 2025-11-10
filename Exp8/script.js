/*function changeColorOnHover() {
    document.body.style.backgroundColor = "#90e0ef"; // light blue
}

function changeColorOnFocus() {
    document.body.style.backgroundColor = "#f4a261"; // orange
}

function resetColor() {
    document.body.style.backgroundColor = "white";
}
*/

const input = document.getElementById("focusInput");
const resetBtn = document.getElementById("resetBtn");

document.body.addEventListener("mouseover", () => {
    document.body.style.backgroundColor = "#90e0ef"; // light blue
});

input.addEventListener("focus", () => {
    document.body.style.backgroundColor = "#f4a261"; // orange
});

resetBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "white";
});
