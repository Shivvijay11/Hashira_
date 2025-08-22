
const fs = require("fs");

// Function to decode number from given base
function decodeValue(base, valueStr) {
    return parseInt(valueStr, base);
}

// Lagrange interpolation to find f(0) = c
function lagrangeInterpolation(points) {
    let c = 0;

    for (let i = 0; i < points.length; i++) {
        let [xi, yi] = points[i];
        let term = yi;

        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                let [xj, _] = points[j];
                term *= (0 - xj) / (xi - xj); // Evaluating at x=0
            }
        }

        c += term;
    }
    return Math.round(c); // rounding in case of floating errors
}

// Main function
function main() {
    // Read JSON input from file (input.json)
    const rawData = fs.readFileSync("input.json");
    const input = JSON.parse(rawData);

    const n = input.keys.n;
    const k = input.keys.k;

    // Collect first k roots
    let points = [];
    let count = 0;

    for (let key in input) {
        if (key === "keys") continue;
        if (count >= k) break;

        let x = parseInt(key);
        let base = parseInt(input[key].base);
        let y = decodeValue(base, input[key].value);

        points.push([x, y]);
        count++;
    }

    console.log("Decoded points:", points);

    // Find secret c using Lagrange
    const secretC = lagrangeInterpolation(points);

    console.log("The secret (c) is:", secretC);
}

main();
