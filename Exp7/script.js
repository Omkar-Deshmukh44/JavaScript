let arr = [];

function addElement() {
    let value = document.getElementById("valueInput").value.trim();

    if (value === "") {
        alert("Please enter a value!");
        return;
    }

    try {
        let parsed = JSON.parse(value);
        arr.push(parsed);
    } catch {
        arr.push(value);
    }

    document.getElementById("valueInput").value = "";
    document.getElementById("arrayDisplay").innerText = JSON.stringify(arr);
}

function checkElement() {
    let index = Number(document.getElementById("indexInput").value);

    if (isNaN(index) || index < 0 || index >= arr.length) {
        alert("Please enter a valid index!");
        return;
    }

    let element = arr[index];

    if (Array.isArray(element)) {
        document.getElementById("result").innerText = `Element at index ${index} is an array: ${JSON.stringify(element)}`;
    } else {
        document.getElementById("result").innerText = `Element at index ${index} is NOT an array. Value: ${element}`;
    }
}
