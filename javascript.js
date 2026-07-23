console.log(23 + 97);
console.log(46 * 50);
console.log(4 + 6 + 9) / 77;

let a = 10;
console.log(a);
let b = 7 * a;
console.log(b);

const max = 57;
const actual = max - 13;
const percentage = actual / max;
console.log(percentage);

const badString = String;
console.log(badString);

const single = 'Single Quotes';
const  double = "Double Quotes";
const backsticks = `Backsticks`;

console.log(single);
console.log(double);
console.log(backsticks);

 const name = `Chris`;
 const greeting = `Hello ${name}`;

 console.log(greeting);

 const one = `Hello`;
 const two = `How are you`;
 const joined = `${one} ${two}`;
 console.log(joined);

const button = document.querySelector("button")

function greet () {
    const name = prompt("What is your name");
    const greeting = document.querySelector("#greeting");
    greeting.textContent = `Hello ${name} nice to see you!`;
}
button.addEventListener("click", greet);

const greeting3 = "Howdy";
const name3 = "Ramesh";
console.log(`${greeting3} ${name3}`);

const song = `Fight the Youth`;
const score = 9;
const highScore = 10;
const output = `I like the song ${song} i gave it a score of ${(score / highScore)} * 100%.`;
console.log(output);

const newLine = "One day you finally knew \nwhat you had to do, and began;
console.log(newLine);