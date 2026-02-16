let score = prompt("Enter a number: ");

if (score > 80 && score <= 100) {
    console.log("A");
} 

  else if (score > 60 && score <= 80) {
    console.log("B");
} else if (score > 40 && score <= 60) {
    console.log("C");
} else if (score >= 33 && score <= 40) {
    console.log("D");
}  else {
    console.log("F");
}   

console.log("Your score is: " + score);