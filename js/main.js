let eventDate = new Date("Nov 21, 2025 20:00:00").getTime();

let timer = setInterval(function() {
  let now = new Date().getTime();
  let diff = eventDate - now;

  if (diff <= 0) {
    clearInterval(timer);
    document.querySelector(".countdown").innerHTML = "<h3>Event Started!</h3>";
    return;
  }

  let days = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}, 1000);








// let maths = 20;    
// let computer = 19; 
// let chemistry = 18;
// let biology = 16;  
// let physics = 15;  

// let total = physics + chemistry + biology + maths + computer; 
// let percentage = (total * 100) / 100;

// let grade;

// if (percentage >= 90) grade = "A";
// else if (percentage >= 80) grade = "B";
// else if (percentage >= 70) grade = "C";
// else if (percentage >= 60) grade = "D";
// else if (percentage >= 40) grade = "E";
// else grade = "F";

// console.log("Total Marks: " + total);
// console.log("Percentage: " + percentage + "%");
// console.log("Grade: " + grade);



// let  c = 77, a = 44, b = 55; 

// let max = a;
// if (b > max) max = b;
// if (c > max) max = c;

// let min = a;
// if (b < min) min = b;
// if (c < min) min = c;

// console.log("Max = " + max);
// console.log("Min = " + min);



// let num =  -4; 

// if (num > 0) console.log("Positive");
// else if (num < 0) console.log("Negative");
// else console.log("Zero");


// let number = 9; 

// if (number % 2 === 0) console.log("Even");
// else console.log("Odd");






// let base = 64; 

// let i = 0;
// while (i * i * i <= base) {
//     result = i;
//     i++;
// }

// console.log("Root = " + result);




// let num1 = 10;
// let num2 = 5;
// let operation = "/";

// let calc;

// if (operation === "+") calc = num1 + num2;
// else if (operation === "-") calc = num1 - num2;
// else if (operation === "*") calc = num1 * num2;
// else if (operation === "/") calc = num1 / num2;
// else calc = "Invalid Operation";

// console.log("Result = " + calc);


// ================================
// 1) درجات 5 مواد وحساب النسبة والـ Grade
// ================================
// let physics = parseInt(prompt("Enter Physics marks (out of 20):"));
// let chemistry = parseInt(prompt("Enter Chemistry marks (out of 20):"));
// let biology = parseInt(prompt("Enter Biology marks (out of 20):"));
// let maths = parseInt(prompt("Enter Mathematics marks (out of 20):"));
// let computer = parseInt(prompt("Enter Computer marks (out of 20):"));

// let total = physics + chemistry + biology + maths + computer; // max = 100
// let percentage = (total * 100) / 100;

// let grade;
// if (percentage >= 90) grade = "A";
// else if (percentage >= 80) grade = "B";
// else if (percentage >= 70) grade = "C";
// else if (percentage >= 60) grade = "D";
// else if (percentage >= 40) grade = "E";
// else grade = "F";

// console.log("===== Q1 Result =====");
// console.log("Total Marks: " + total);
// console.log("Percentage: " + percentage + "%");
// console.log("Grade: " + grade);

// // ================================
// // 2) إدخال 3 أرقام وحساب الماكس والمين
// // ================================
// let a = parseInt(prompt("Enter first number:"));
// let b = parseInt(prompt("Enter second number:"));
// let c = parseInt(prompt("Enter third number:"));

// let max = a;
// if (b > max) max = b;
// if (c > max) max = c;

// let min = a;
// if (b < min) min = b;
// if (c < min) min = c;

// console.log("===== Q2 Result =====");
// console.log("Max = " + max);
// console.log("Min = " + min);

// // ================================
// // 3) رقم موجب أو سالب
// // ================================
// let num = parseInt(prompt("Enter a number to check positive/negative:"));

// console.log("===== Q3 Result =====");
// if (num > 0) console.log(num + " is Positive");
// else if (num < 0) console.log(num + " is Negative");
// else console.log("Number is Zero");

// // ================================
// // 4) رقم زوجي أو فردي
// // ================================
// let number = parseInt(prompt("Enter a number to check even/odd:"));

// console.log("===== Q4 Result =====");
// if (number % 2 === 0) console.log(number + " is Even");
// else console.log(number + " is Odd");

// // ================================
// // 5) حساب الجذر (Root) بطريقة بسيطة
// // ================================
// let base = parseInt(prompt("Enter a number:"));
// let root = parseInt(prompt("Enter the root (e.g. 2 for square, 3 for cube):"));

// let result = 1;
// let i = 1;
// while (true) {
//     let power = 1;
//     for (let j = 1; j <= root; j++) {
//         power = power * i; // i ^ root
//     }
//     if (power > base) break;
//     result = i;
//     i++;
// }

// console.log("===== Q5 Result =====");
// console.log("Approx " + root + "th root of " + base + " is: " + result);

// // ================================
// // 6) آلة حاسبة بسيطة
// // ================================
// let num1 = parseInt(prompt("Enter first number:"));
// let num2 = parseInt(prompt("Enter second number:"));
// let operation = prompt("Enter operation (+, -, *, /):");

// let calc;
// if (operation === "+") calc = num1 + num2;
// else if (operation === "-") calc = num1 - num2;
// else if (operation === "*") calc = num1 * num2;
// else if (operation === "/") calc = num1 / num2;
// else calc = "Invalid Operation";

// console.log("===== Q6 Result =====");
// console.log("Result = " + calc);



// for (let i = 2; i <= 100; i++) {
//   let x = true;

//   for (let j = 2; j < i; j++) {
//     if (i % j === 0) {
//       x = false;
//     }
//   }

//   if (x) {
//     console.log(i);
//   }
// }

// let ali =[10,20,30,40];

// let sum=0;

// for(let i=0; i<ali.length; i++){
//   sum+=ali[i];
// }

// let mohamed = sum/ali.length;
// console.log(mohamed)


// let today =new Date();

// let day = today.getDay();
// let month = today.getMonth();
// let year = today.getFullYear();

// let alo = `${day}/${month}/${year}`;
// console.log(alo);


let today = new Date();


let days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];


let months = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];


let dayName = days[today.getDay()];
let monthName = months[today.getMonth()];
let year = today.getFullYear();
let dayNum = today.getDate();


let dateString = `اليوم هو ${dayName} ${dayNum} من شهر ${monthName} لعام ${year}`;

console.log(dateString);
