  //question # 1
//  var city = prompt("Enter your city name:");
//  city = city.toLowerCase();
//  if (city === "karachi") {
//      alert("Welcome to city of lights");
//  } else {
//     alert("Welcome to " + city);
//     }


  //question # 2

//  var gender = prompt("Enter your gender (male/female):");
//   gender = gender.toLowerCase();
//     if (gender === "male") {
//         alert("Good Morning Sir.");
//     } else if (gender === "female") {
//         alert("Good Morning Ma’am.");
//     } else {
//         alert("Good Morning!");
//     }


    //question # 3

//  var color = prompt("Enter the traffic signal color (Red, Yellow, Green):");
//   color = color.toLowerCase();

//     if (color === "red") {
//         alert("Must Stop");
//     } else if (color === "yellow") {
//         alert("Ready to move");
//     } else if (color === "green") {
//         alert("Move now");
//     } else {
//         alert("Invalid color entered. Please enter Red, Yellow, or Green.");
//     }


    //question # 4

//   var fuel = parseFloat(prompt("Enter remaining fuel in litres:"));
//   if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
//   } else {
//     alert("You have enough fuel");
//     }


    //question # 5
  //a
//  var a = 4;
// if (++a === 5) {
//  alert("given condition for variable a is true");
// }

  //b
// var b = 82;
// if (b++ === 83) {
//   alert("given condition for variable b is true");
// }

  //c
//  var c = 12;
//  if (c++ === 13) {
//   alert("condition 1 is true");
//  }

//  if (c === 13) {
//    alert("condition 2 is true");
//  }

// if (++c < 14) {
//   alert("condition 3 is true");
// }

// if (c === 14) {
//   alert("condition 4 is true");
// }

//   //d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//   alert("The cost equals");
// }

//   //e
// if (true) {
//   alert("True");
// }
// if (false) {
//   alert("false");
// }
//   //f
// if ("car" < "cat") {
//   alert("car is smaller than cat");
// }


      //question # 6
// var sub1 = parseFloat(prompt("Enter marks obtained in Subject 1:"));
// var sub2 = parseFloat(prompt("Enter marks obtained in Subject 2:"));
// var sub3 = parseFloat(prompt("Enter marks obtained in Subject 3:"));
// var totalMarks = parseFloat(prompt("Enter total marks:"));

// // Calculate total obtained and percentage
// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// // Determine grade and remarks
// var grade, remarks;
// if (percentage >= 80) {
//     grade = "A-1";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// // Display result in a table
// var result = "<table border='1' cellpadding='8'>";
// result += "<tr><th>Total Marks</th><td>" + totalMarks + "</td></tr>";
// result += "<tr><th>Marks Obtained</th><td>" + obtainedMarks + "</td></tr>";
// result += "<tr><th>Percentage</th><td>" + percentage.toFixed(2) + "%</td></tr>";
// result += "<tr><th>Grade</th><td>" + grade + "</td></tr>";
// result += "<tr><th>Remarks</th><td>" + remarks + "</td></tr>";
// result += "</table>";

// document.writeln(result);


      //question # 7

//  var secretNumber = 7;
//  var userGuess = parseInt(prompt("Guess the secret number (1 to 10):"));

//  if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer");
//   } else if (userGuess + 1 === secretNumber) {
//         alert("Close enough to the correct answer");
//   } else {
//         alert("Try again!");
//   }


      //question # 8

  // var number = parseInt(prompt("Enter a number to check if it's divisible by 3:"));
  // if (number % 3 === 0) {
  //   alert("The number " + number + " is divisible by 3.");
  // } else {
  //   alert("The number " + number + " is NOT divisible by 3.");
  // }


  //question # 9

//  var number = parseInt(prompt("Enter a number:"));
//   if (number % 2 === 0) {
//     alert("The number " + number + " is Even.");
//   } else {
//     alert("The number " + number + " is Odd.");
//   }


  //question # 10

//  var temperature = parseFloat(prompt("Enter the temperature in °C:"));
//  // Show message based on temperature
//   if (temperature > 40) {
//     alert("It is too hot outside.");
//    } else if (temperature > 30) {
//     alert("The Weather today is Normal.");
//    } else if (temperature > 20) {
//     alert("Today’s Weather is cool.");
//    } else if (temperature > 10) {
//     alert("OMG! Today’s weather is so Cool.");
//    } else {
//     alert("It’s really cold today!");
//    }


  //question # 11

//  var num1 = parseFloat(prompt("Enter the first number:"));
//  var num2 = parseFloat(prompt("Enter the second number:"));
//  var operation = prompt("Enter the operation (+, -, *, /, %):");
//  var result;

//   // Use if statements to perform operations
//     if (operation === "+") {
//         result = num1 + num2;
//         alert("Result: " + result);
//     } 
//     else if (operation === "-") {
//         result = num1 - num2;
//         alert("Result: " + result);
//     } 
//     else if (operation === "*") {
//         result = num1 * num2;
//         alert("Result: " + result);
//     } 
//     else if (operation === "/") {
//         if (num2 !== 0) {
//             result = num1 / num2;
//             alert("Result: " + result);
//         } else {
//             alert("Error: Division by zero");
//         }
//     } 
//     else if (operation === "%") {
//         if (num2 !== 0) {
//             result = num1 % num2;
//             alert("Result: " + result);
//         } else {
//             alert("Error: Division by zero");
//         }
//     } 
//     else {
//         alert("Invalid operation entered.");
//     }
