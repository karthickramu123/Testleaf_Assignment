//Javascript Array

//Add elements at end of the array

let numbers=[10,20,30]
numbers.push(40);
console.log(`After push():${numbers}`);

//Removes last element from array

numbers.pop();
console.log(`After pop():${numbers}`);

//Removes first element from array
numbers.shift();
console.log(`After shift():${numbers}`);

//Add elements at beginning of the array
numbers.unshift(5);
console.log(`After unshift():${numbers}`);

//Check whether an element exists in the array
const exists=numbers.includes(20);
console.log(`numbers includes 20? ${exists}`);

//Find the position of an element in the array
const position=numbers.indexOf(30);
console.log(`The position of 30 in the array: ${position}`);

//Convert array into string
const numbersString=numbers.join("-");
console.log(`After join(): ${numbersString}`);

//Reverse the array
const reversedNumbers=numbers.reverse();
console.log(`After reverse(): ${reversedNumbers}`);

//Sort the array
const sortedNumbers=numbers.sort((a,b)=>a-b);
console.log(`After sort(): ${sortedNumbers}`);

//Slice the array
const slicedNumbers=numbers.slice(1,4);
console.log(`After slice(): ${slicedNumbers}`);

//Splice the array
numbers.splice(1,2);
console.log(`After splice(): ${numbers}`);