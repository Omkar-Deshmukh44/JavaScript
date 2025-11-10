function calcRectangle() {
    let length = Number(document.getElementById("rectLength").value);
    let breadth = Number(document.getElementById("rectBreadth").value);

    if (length <= 0 || breadth <= 0) {
        document.getElementById("rectResult").innerHTML = "Enter positive values for length and breadth.";
        return;
    }

    let area = length * breadth;
    document.getElementById("rectResult").innerHTML = "Area of Rectangle: " + area;
}

function calcCircle() {
    let radius = Number(document.getElementById("circleRadius").value);

    if (radius <= 0) {
        document.getElementById("circleResult").innerHTML = "Radius must be positive.";
        return;
    }

    let area = Math.PI * radius * radius;
    document.getElementById("circleResult").innerHTML = "Area of Circle: " + area;
}

function calcTriangle() {
    let a = Number(document.getElementById("sideA").value);
    let b = Number(document.getElementById("sideB").value);
    let c = Number(document.getElementById("sideC").value);

    // Check positive sides
    if (a <= 0 || b <= 0 || c <= 0) {
        document.getElementById("triangleResult").innerHTML = "All sides must be positive.";
        return;
    }

    // Check triangle inequality
    if (a + b <= c || b + c <= a || a + c <= b) {
        document.getElementById("triangleResult").innerHTML = "Invalid triangle. Sum of any two sides must be greater than the third.";
        return;
    }

    let s = (a + b + c) / 2; 
    let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    document.getElementById("triangleResult").innerHTML = "Area of Triangle: " + area;
}
