//1
const str = "123";
const num = Number(str);
const result = num + 7; 
//2
function validate(value) {
  if (!value) return "Invalid";
  return "Valid";
}
//3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1,3,5,7,9
}
//4
const arr = [1,2,3,4,5];
const evens = arr.filter(n => n % 2 === 0); 
//5
const a = [1,2,3];
const b = [4,5,6];
const data= [...a, ...b]; 
//6
function dayName(n) {
  switch(n) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}
//7
const strs = ["a","ab","abc"];
const lengths = strs.map(s => s.length); 
//8
function checkDiv(n) {
  if (n % 3 === 0 && n % 5 === 0) return "Divisible by both";
  if (n % 3 === 0) return "Divisible by 3";
  if (n % 5 === 0) return "Divisible by 5";
  return "Not divisible by 3 or 5";
}
//9
const square = x => x * x;
//10
function describePerson(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}
// 11
function sum(...nums) {
  return nums.reduce((a,b) => a + b, 0);
}
// 12
function waitAndSucceed() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
//13
function maxInArray(arr) {
  return Math.max(...arr);
}
// 14
function keysOnly(obj) {
  return Object.keys(obj);
}
// 15
function splitWords(str) {
  return str.split(" ");
}
// part2





