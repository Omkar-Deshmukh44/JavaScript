function reverseString() {
    let s = document.getElementById("str").value;
    let reversed = s.split("").reverse().join("") ;
    document.getElementById("reverseResult").innerHTML = "Reversed String: " + reversed;
}

function replaceChar() {
    let s = document.getElementById("str").value;
    let oldC = document.getElementById("oldChar").value;
    let newC = document.getElementById("newChar").value;

    let replaced = s.replace(oldC, newC);
    document.getElementById("replaceResult").innerHTML = "After Replacement: " + replaced;
}

function checkPalindrome() {
    let s = document.getElementById("str").value;
    let reversed = s.split("").reverse().join("");

    if (s === reversed) {
        document.getElementById("palindromeResult").innerHTML = s + " is a Palindrome ";
    } else {
        document.getElementById("palindromeResult").innerHTML = s + " is NOT a Palindrome";
    }
}
