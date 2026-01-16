let score = 0;
let selectionInput = prompt(`What is 9 * 9?`);
let selectionInput2 = prompt(`How many syllables are in the word "pineapple"?`)
let selectionInput3 = prompt(`How many continents are there?`)

if (Number(selectionInput) === 81) {
    alert(`Correct!`);
    score = score + 1;
} else if (Number(selectionInput) === 99) {
    alert(`Incorrect!`)
    score = score ;
} else if (Number(selectionInput) === 78) {
    alert(`Incorrect!`)
    score = score ;
}

if (Number(selectionInput2) === 3) {
    alert(`Correct!`);
    score = score + 1;
} else if (Number(selectionInput2) === 2) {
    alert(`Incorrect!`)
    score = score;
} else if (Number(selectionInput2) === 4) {
    alert(`Incorrect!`)
    score = score;
}

if (Number(selectionInput3) === 7) {
    alert(`Correct!`)
    score = score + 1;
} else if (Number(selectionInput3) === 8) {
    alert(`Incorrect!`)
    score = score;
} else if (Number(selectionInput3) === 6) {
    alert(`Incorrect!`)
    score = score;
}

if (score === 0) {
    alert(`You didn't get any right :(`);
} else if (score === 3) {
    alert(`WOOHOO! Perfect score! Here's a cupcake!`);
} else {
    alert(`Nice job! You got " + score + " questions right.`);
}