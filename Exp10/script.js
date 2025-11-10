const num = parseInt(process.argv[2]);

if (isNaN(num)) {
    console.log("Please provide a valid number!");
    console.log("Example: node multiplication_table.js 5");
    process.exit(1);
}

console.log(`\n Multiplication Table of ${num} (Using for loop)\n`);
for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}

console.log(`\n Multiplication Table of ${num} (Using while loop)\n`);
let j = 1;
while (j <= 10) {
    console.log(`${num} x ${j} = ${num * j}`);
    j++;
}

console.log(`\n Multiplication Table of ${num} (Using do...while loop)\n`);
let k = 1;
do {
    console.log(`${num} x ${k} = ${num * k}`);
    k++;
} while (k <= 10);
