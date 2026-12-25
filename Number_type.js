
function Number_type(number){

if(number>0){

    return "Positive";
} 
else if(number<0){

    return "Negative";
}
else if (number ===0){
    return "Zero";

}


}

console.log(Number_type(-5));
console.log(Number_type(0));
console.log(Number_type(5));