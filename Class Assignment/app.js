//ques:1
var age = 20;
if(age >= 18){
    console.log("You are eligibe");
    
} else{
    console.log("You are not eligible");
    
}

//ques:2
var fullName = "muhammad hasan ashraf"
console.log(fullName.toUpperCase());
console.log(fullName.length);
console.log(fullName.includes("hasan"));

//ques:3
var number = 15;
if(number > 0){
    console.log("Positive");
    
}
else if(number < 0){
    console.log("Negative");
    
}
else{
    console.log("Zero");
    
}

if(number % 2 ==0){
    console.log("Even");
    
} else{
    console.log("Odd");
    
}

//ques:4
for (var i = 1; i <= 10; i++) {

    if (i % 2 == 0) {
        console.log(i);
    }

}

//ques:5
var students = ["Ali", "Ahmed", "Sara", "Usman"]
students.push("Dania");
students.shift();
console.log(students.length);
console.log(students);

//ques:6
var marks =  89;

function calculateGrade(marks) {

    if (marks >= 80) {
        console.log("A Grade");
    }
    else if (marks >= 70) {
        console.log("B Grade");
    }
    else if (marks >= 60) {
        console.log("C Grade");
    }
    else if (marks >= 50) {
        console.log("D Grade");
    }
    else {
        console.log("Fail");
    }

}function calculateGrade(marks) {

    if (marks >= 80) {
        console.log("A Grade");
    }
    else if (marks >= 70) {
        console.log("B Grade");
    }
    else if (marks >= 60) {
        console.log("C Grade");
    }
    else if (marks >= 50) {
        console.log("D Grade");
    }
    else {
        console.log("Fail");
    }

}

calculateGrade(85);
calculateGrade(75);
calculateGrade(65);
calculateGrade(55);
calculateGrade(40);

//ques:7
var numbers = [10, 25, 30, 45, 50, 65, 70];

var sum = 0;

for (var i = 0; i < numbers.length; i++) {

    // Greater than 30
    if (numbers[i] > 30) {
        console.log(numbers[i]);
    }

    // Calculate sum
    sum = sum + numbers[i];

}

// Calculate average
var average = sum / numbers.length;

console.log("Total Sum: " + sum);
console.log("Average: " + average);

//ques:8
var text = "javascript";

var vowels = 0;

for (var i = 0; i < text.length; i++) {

    console.log(text[i]);

    if (
        text[i] == "a" ||
        text[i] == "e" ||
        text[i] == "i" ||
        text[i] == "o" ||
        text[i] == "u"
    ) {
        vowels++;
    }

}

console.log("Total Vowels: " + vowels);

//ques:9
var numbers = [12, 45, 7, 89, 34, 2, 56];

var largest = numbers[0];
var smallest = numbers[0];

for (var i = 0; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }

}

console.log("Largest Number: " + largest);
console.log("Smallest Number: " + smallest);