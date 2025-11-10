function compareStrings() {
    let str1 = document.getElementById("s1").value;
    let str2 = document.getElementById("s2").value;
    let result = "";

    // Strict Equality
    result += "Strict Equality (===): " + (str1 === str2) + "<br>";

    // Loose Equality
    result += "Loose Equality (==): " + (str1 == str2) + "<br>";

    // Length Comparison
    if (str1.length === str2.length) result += "Both have equal length<br>";
    else result += "Length is different<br>";

    // localeCompare()
    let cmp = str1.localeCompare(str2);
    result += "localeCompare(): " + cmp + " (";
    if (cmp === 0) result += "Strings are Equal";
    else if (cmp < 0) result += `"${str1}" comes before "${str2}"`;
    else result += `"${str1}" comes after "${str2}"`;
    result += ")";

    document.getElementById("output").innerHTML = result;
}
