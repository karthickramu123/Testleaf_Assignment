// Assignment Requirements:
// 1 Use push() to add elements into an array
// 2 Use pop() to remove the last element
// 3 Use shift() to remove the first element
// 4 Use unshift() to add an element at the beginning
// 5 Use includes() to check whether an element exists
// 6 Use indexOf() to find the position of an element
// 7 Use join() to convert array into string
// 8 Use reverse() to reverse the array
// 9 Use sort() to sort the array

let arr=[10,9,15,14,11,12,13];

//push() to add elements into an array
arr.push(16);
console.log(`After push() the arrary: ${arr}`);

//pop() to remove the last element
arr.pop();
console.log(`After pop(): ${arr}`);

//shift() to remove the first element
arr.shift();
console.log(`After shift(): ${arr}`);

//unshift() to add an element at the beginning
arr.unshift(9);
console.log(`After unshift(): ${arr}`);

//Sort() to sort the array
let sortedArr = arr.sort((a,b)=>a-b);
console.log(`After sort(): ${sortedArr}`);

//includes() to check whether an element exists
console.log(`Does the arrary includes 11? ${arr.includes(11)}`);

//indexOf() to find the position of an element
console.log(`The position of 11 in the array: ${arr.indexOf(11)}`);

//join() to convert array into string
let joinarr=arr.join();
console.log(`After join(): ${joinarr}`);

//reverse() to reverse the array
let reversedArr = arr.reverse();
console.log(`After reverse(): ${reversedArr}`);

