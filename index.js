// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const perHourWage = prompt('How much are you earning per hour?');
const hours = prompt('How many hours are you working a day?');
const perDay = hours * perHourWage;
console.log(`Per day, you earn $${perDay}`);

const days = prompt('How many days are you working a week?');
const perWeek = perDay * days;
console.log(`Per week, you earn $${perWeek}`);

const weeksWorked = prompt('How many weeks are you working a month?');
const perMonth = perWeek * weeksWorked;
console.log(`Per month, you earn $${perMonth}`);
