function generateTableFor() {
    let x = Number(document.getElementById("forMultiplicand").value);
    let y = Number(document.getElementById("forMultiplier").value);
    let table = "";

    for (let i = 1; i <= y; i++) {
        table += `${x} × ${i} = ${x * i}<br>`;
    }

    document.getElementById("forResult").innerHTML = table;
}

function generateTableWhile() {
    let x = Number(document.getElementById("whileMultiplicand").value);
    let y = Number(document.getElementById("whileMultiplier").value);
    let i = 1;
    let table = "";

    while (i <= y) {
        table += `${x} × ${i} = ${x * i}<br>`;
        i++;
    }

    document.getElementById("whileResult").innerHTML = table;
}

function generateTableDoWhile() {
    let x = Number(document.getElementById("doMultiplicand").value);
    let y = Number(document.getElementById("doMultiplier").value);
    let i = 1;
    let table = "";

    if (y <= 0) {
        document.getElementById("doResult").innerHTML = "Please enter a multiplier greater than 0!";
        return;
    }

    do {
        table += `${x} × ${i} = ${x * i}<br>`;
        i++;
    } while (i <= y);

    document.getElementById("doResult").innerHTML = table;
}
