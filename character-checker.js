//babsy forever

const readlineSync = require("readline-sync");

// Ask the user for a word or phrase
let text = readlineSync.question("Whats the first word that comes to mind: ");

// Ask the user for an index number
let index = readlineSync.questionInt("Think of a number preferably less then five: ");

// Check if index is valid
if (index < 0 || index >= text.length) {
  console.log("That wasn't quite right. Try again!");
} else {
  console.log("Character at index " + index + " is: " + text[index]);
}
