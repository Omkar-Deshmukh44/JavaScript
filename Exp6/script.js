let arr = [];

function addElement() {
    let value = document.getElementById("addValue").value;

    if (value === "") {
        alert("Please enter a value to add!");
        return;
    }

    arr.push(Number(value)); // convert input to number
    document.getElementById("addValue").value = ""; // clear input box
    updateDisplay();
}

function updateDisplay() {
    let display = "" ;
    display += "Current Array: [" + arr[0];
    for(let i = 1 ; i < arr.length ; i++){
        display += "," + arr[i] ;
    }
    display += "]" ;
    document.getElementById("arrayDisplay").innerHTML = display;
}

function removeElement() {
    let value = Number(document.getElementById("removeValue").value);
    arr = arr.filter(item => item !== value);
    document.getElementById("removeResult").innerHTML = "After removing " + value + ": [" + arr.join(", ") + "]";
    updateDisplay();
}

function checkValue() {
    let value = Number(document.getElementById("checkValue").value);
    let exists = arr.includes(value);
    document.getElementById("checkResult").innerHTML = exists
        ? value + " exists in the array."
        : value + " does NOT exist in the array.";
}

function emptyArray() {
    arr = [];
    document.getElementById("emptyResult").innerHTML = "Array has been emptied.";
    updateDisplay();
}
