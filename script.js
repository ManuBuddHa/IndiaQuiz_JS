const prompt = require('prompt-sync')();
console.log('Welcome to the Quiz!');
const name = prompt('What is your name? ');
console.log(`Hello, ${name}!`);
let correctAnswers = 0;
const q1 = prompt('When did India got independence?');
const aq1 = '1947';
if (q1 === aq1) {
  console.log('Correct!');
  correctAnswers++;
} else {
  console.log('Incorrect. The correct answer is 1947.');
}
const q2 = prompt('What is the capital of India?');
const aq2 = 'new delhi';
if (q2.toLowerCase() === aq2) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is New Delhi.');
}
const q3 = prompt('Who is the Prime Minister of India?');
const aq3 = 'narendra modi';
if (q3.toLowerCase() === aq3) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is Narendra Modi.');
}
const q4 = prompt('What is the currency of India?');
const aq4 = 'rupee';
if (q4.toLowerCase()===aq4) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is Rupee.');
}
const q5 = prompt('What is the national animal of India?');
const aq5 = 'tiger';
if (q5.toLowerCase()===aq5) {
  console.log('Correct!');
  correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is Tiger.');
}
console.log(`You got ${correctAnswers} correct answers.`);
const percentage = (correctAnswers / 5) * 100;
console.log(`Your score is ${percentage}%.`);