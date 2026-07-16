//Part 1: Variables and Data Types

//Q1. Create two variables named firstName and lastName and print your full name.
let firstName = "Surajit";
let lastName = "Kalita";

console.log(firstName + " " + lastName);

//Output:
//Surajit Kalita

//Q2. Create a variable age and store your age in it. Print the value and its data type.
let age = 21;

console.log(age);
console.log(typeof age);

//Output:
//21
//number

//Q3. Create variables of type string, number, boolean, undefined, and null. Print their data types.
let name = "Surajit";
let marks = 95;
let passed = true;
let city;
let value = null;

console.log(typeof name);
console.log(typeof marks);
console.log(typeof passed);
console.log(typeof city);
console.log(typeof value);

//Output:
//string
//number
//boolean
//undefined
//object

//Q4. Create two numbers and print their sum, difference, product, and division.
let a = 20;
let b = 5;

console.log("Sum =", a + b);
console.log("Difference =", a - b);
console.log("Product =", a * b);
console.log("Division =", a / b);

//Output:
//Sum = 25
//Difference = 15
//Product = 100
//Division = 4

//Q5. Create a variable price = 99.99 and print its data type.
let price = 99.99;

console.log(price);
console.log(typeof price);

//Output:
//99.99
//number

//Q6. Predict the output.
console.log(typeof null);
console.log(typeof undefined);

//Output:
//object
//undefined

//Part 2: Comparison Operators

//Q1. Create two variables and check ==, ===, !=, !==, >, <, >=, and <=.
let a = 10;
let b = "10";

console.log(a == b);
console.log(a === b);
console.log(a != b);
console.log(a !== b);
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);

//Output
//true
//false
//false
//true
//false
//false
//true
//true

//Q2. Predict the output.
console.log(10 == "10");
console.log(10 === "10");

//Output
//true
//false

//Q3. Predict the output.
console.log(null == undefined);
console.log(null === undefined);

//Output
//true
//false

//Q4. Write a program to compare the ages of two people and print who is older.

let age1 = 25;
let age2 = 20;

if(age1 > age2){
console.log("Person 1 is older");
}
else if(age2 > age1){
console.log("Person 2 is older");
}
else{
console.log("Both are of the same age");
}

//Output
//Person 1 is older

//Part 3: Conditional Statements

//Q1. Write a program to check whether a number is positive or negative.
let num = -5;

if (num > 0) {
console.log("Positive Number");
}
else if (num < 0) {
console.log("Negative Number");
}
else {
console.log("Zero");
}

//Output:
//Negative Number

//Q2. Write a program to check whether a student has passed or failed. Passing marks are 40.
let marks = 65;

if (marks >= 40) {
console.log("Pass");
}
else {
console.log("Fail");
}

//Output:
//Pass

//Q3. Write a program to find the larger number between two numbers.
let a = 20;
let b = 15;

if (a > b) {
console.log(a + " is larger");
}
else if (b > a) {
console.log(b + " is larger");
}
else {
console.log("Both numbers are equal");
}

//Output:
//20 is larger

//Q4. Write a program to find the largest among three numbers.
let a = 10;
let b = 25;
let c = 15;

if (a > b && a > c) {
console.log(a + " is largest");
}
else if (b > a && b > c) {
console.log(b + " is largest");
}
else {
console.log(c + " is largest");
}

//Output:
//25 is largest

//Q5. Write a program to check whether a number is even or odd.

let num = 12;

if (num % 2 == 0) {
console.log("Even Number");
}
else {
console.log("Odd Number");
}

//Output:
//Even Number

//Q6. Write a program that prints:
Excellent (marks above 90)
Good (75-90)
Average (50-74)
Fail (below 50)

let marks = 82;

if (marks > 90) {
console.log("Excellent");
}
else if (marks >= 75) {
console.log("Good");
}
else if (marks >= 50) {
console.log("Average");
}
else {
console.log("Fail");
}

//Output:
//Good

//Part 4: Arrays

//Q1. Create an array containing a string, number, boolean, null, and undefined.
let arr = ["Surajit", 21, true, null, undefined];
console.log(arr);

//Output
//["Surajit", 21, true, null, undefined]

//Q2. Print the first element, last element, and length of the array.
let arr = ["Apple", "Banana", "Mango", "Orange"];
console.log("First Element:", arr[0]);
console.log("Last Element:", arr[arr.length - 1]);
console.log("Length:", arr.length);

//Output
//First Element: Apple
//Last Element: Orange
//Length: 4

//Q3. Add two elements using push().
let fruits = ["Apple", "Banana"];
fruits.push("Mango", "Orange");
console.log(fruits);

//Output
//["Apple", "Banana", "Mango", "Orange"]

//Q4. Remove the last element using pop().
let fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log(fruits);

//Output
//["Apple", "Banana"]

//Q5. Replace the third element with your city name.
let places = ["Delhi", "Mumbai", "Kolkata", "Chennai"];
places[2] = "Guwahati";
console.log(places);

//Output
//["Delhi", "Mumbai", "Guwahati", "Chennai"]

//Q6. Create the array [10, 20, 30, 40, 50] and perform the following operations:
//Print the length
//Add 60
//Remove the last element
//Change 30 to 100
//Print the final array
let numbers = [10, 20, 30, 40, 50];
console.log("Length:", numbers.length);
numbers.push(60);
numbers.pop();
numbers[2] = 100;
console.log(numbers);

//Output
//Length: 5
//[10, 20, 100, 40, 50]

//Q7. Create a nested array:
let data = [1, 2, [3, 4, 5], 6];
console.log(data[2][0]);
console.log(data[2][2]);
console.log(data[2].length);

//Output
//3
//5
//3

//Part 5: Output Prediction

//Q1. Predict the output.
let x = 10;
let y = "10";
console.log(x == y);
console.log(x === y);

//Output
//true
//false

//Q2. Predict the output.
let arr = [1, 2, 3];
arr.push(4);
arr.pop();
console.log(arr);

//Output
//[1, 2, 3]

//Q3. Predict the output.
let arr = ["A", "B", "C"];
arr[1] = "Z";
console.log(arr);

//Output
//["A", "Z", "C"]

//Part 4: Arrays

//Q1. Create an array containing a string, number, boolean, null, and undefined.
let arr = ["Surajit", 21, true, null, undefined];
console.log(arr);

//Output
//["Surajit", 21, true, null, undefined]

//Q2. Print the first element, last element, and length of the array.
let arr = ["Apple", "Banana", "Mango", "Orange"];
console.log("First Element:", arr[0]);
console.log("Last Element:", arr[arr.length - 1]);
console.log("Length:", arr.length);

//Output
//First Element: Apple
//Last Element: Orange
//Length: 4

//Q3. Add two elements using push().
let fruits = ["Apple", "Banana"];
fruits.push("Mango", "Orange");
console.log(fruits);

//Output
//["Apple", "Banana", "Mango", "Orange"]

//Q4. Remove the last element using pop().
let fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log(fruits);
//Output
//["Apple", "Banana"]

//Q5. Replace the third element with your city name.
let places = ["Delhi", "Mumbai", "Kolkata", "Chennai"];
places[2] = "Guwahati";
console.log(places);
//Output
//["Delhi", "Mumbai", "Guwahati", "Chennai"]

//Q6. Create the array [10, 20, 30, 40, 50] and perform the following operations:
//Print the length
//Add 60
//Remove the last element
//Change 30 to 100
//Print the final array
let numbers = [10, 20, 30, 40, 50];
console.log("Length:", numbers.length);
numbers.push(60);
numbers.pop();
numbers[2] = 100;
console.log(numbers);

//Output
//Length: 5
//[10, 20, 100, 40, 50]

//Q7. Create a nested array:
let data = [1, 2, [3, 4, 5], 6];
console.log(data[2][0]);
console.log(data[2][2]);
console.log(data[2].length);

//Output
//3
//5
//3

//Challenge Questions

//Q1. Create an array of 10 elements and replace every even index with "JavaScript".
let arr = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
for (let i = 0; i < arr.length; i++) {
if (i % 2 == 0) {
arr[i] = "JavaScript";
}
}
console.log(arr);

//Output
//["JavaScript","B","JavaScript","D","JavaScript","F","JavaScript","H","JavaScript","J"]

//Q2. Create three variables: name, age, and city, and print a complete sentence using them.
let name = "Surajit";
let age = 21;
let city = "Guwahati";
console.log("My name is " + name + ". I am " + age + " years old and I live in " + city + ".");

//Output
//My name is Surajit. I am 21 years old and I live in Guwahati.

//Q3. Create an array with mixed data types and count the number of elements without using length.
let arr = ["JavaScript", 100, true, null, undefined, 50];
let count = 0;
for (let element of arr) {
count++;
}
console.log("Number of elements:", count);

//Output
//Number of elements: 6