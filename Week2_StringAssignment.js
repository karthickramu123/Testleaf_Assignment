function lengthofLastWord(s){

     const trimmed=s.trim();
     const words=trimmed.split(/\s+/);
     const lastword=words[words.length-1];

     console.log(`The length of the last word is: ${lastword.length}`);
     return lastword.length;

}

lengthofLastWord("Hello World"); // Output: 5
lengthofLastWord(" fly me to the moon ");

//function to find the anagram of a given string

function isAnagram(first,second){


const sortedFirst=first
.toLowerCase()
.replace(/\s/g,"")
.split("")
.sort()
.join("");

const sortedSecond=second
.toLowerCase()
.replace(/\s/g,"")
.split("")
.sort()
.join("");

return sortedFirst===sortedSecond;


}
console.log(isAnagram("listen","silent"));
console.log(isAnagram("hello","world"));