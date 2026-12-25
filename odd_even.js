//Learn to implement a JavaScript function determining whether a given number is odd or even.


function isOddOrEven(num){

if(num%2===0){

    
    return "Even";
} else {
    return "Odd";
}


}

const number=9;

console.log(isOddOrEven(number));