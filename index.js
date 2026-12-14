//1. Personallized Greeting
/*var name = prompt("Write a name");
var age = +prompt("write a age");
var year = new Date().getFullYear()-age;
console.log(`Hello ${name}! You are ${age}  years old and you were born around ${year}`);*/
////////////////////////////////////////////////////////////////////
//2. currency converter
/*var egp = +prompt(" enter EGp")
var usd = egp/54.24
var eur =egp/58.43
var gpb =egp/70
console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gpb} GBP`)*/
///////////////////////////////////////////////////////////////////
//3. Even or Odd Checker
/*var number = +prompt("enter the number");
if (number% 2 === 0) {
    console.log(`${number} is an even number`);
}
else{
    console.log(`${number} is an odd number`);
}*/
///////////////////////////////////////////////////////////////////
//4. Time of Day Greeting
/*var hour = +prompt("enter an hour between 0 and 23")
if ( hour>=0 && hour<=11){console.log("Good morning!");}
else if ( hour>=12 && hour<=17){console.log("afternoon!");}
else if ( hour>=18 && hour<=23){console.log("Good evening!");}
else {
    console.log("erro");}*/
////////////////////////////////////////////////////////////////
//5. Average Score Calculator
/*var score1= +prompt("score 1")
var score2= +prompt("score2 ")
var score3= +prompt("score 3")
var average= (score1+score2+score3)/3
if(average>=50){console.log(`Average: ${average}, Status: Pass`)}
else{console.log(`Average: ${average}, Status: fail`)}*/
//////////////////////////////////////////////////////////////////////
//6. Simple Calculator
 /*var num1 = +prompt("num1")
 var op = prompt(" + , - , *, /")
 var num2 = +prompt("num2")
 switch(op){
case "+":
console.log(num1+num2)
break;
case "-":
console.log(num1-num2)
break;
case "*":
console.log(num1*num2);
break;
case "/":
    if(num2===0){console.log("erro");}
console.log(num1/num2);
break;
 }*/
//////////////////////////////////////////////////////////////////////
//7. Multiplication Table
/*var table= +prompt("enter the table number")
for (var i=1; i <=10; i++) {
  var  result= table* i
    console.log(table+"×"+i+"="+result);}*/
    ///////////////////////////////////////////////////////////////////////
//8. Even Numbers Printer
/*for (var i = 2; i<=10; i+=2) {
    console.log(i)}*/
    /////////////////////////////////////////////////////////////////////
//9. Factorial Calculator
/*var num = +prompt("مضروب العدد");
var result = 1 ;
for (var i = 1; i<=num; i++) {
result*= i ;
    
}
console.log(result);*/
//////////////////////////////////////////////////////////////////////////
//10. Smallest Integer Finder
/*var n =1 ;
while(n*n<=50){
    n++
}
console.log(n);*/ 
////////////////////////////////////////////////////////////////////////////
//11. Value Swapper
/*var num1 = +prompt("num1")
var num2 = +prompt("num2")
num1 = num1 + num2
num2 = num1-num2
num1 = num1-num2
console.log(`After Swapping: num1=${num1}, num2=${num2}`)*/
//////////////////////////////////////////////////////////////////////////////////
//12. Movie Access Checker
/*var age = +prompt("enter age")
var hasticket= prompt("have you atickrt")
if (age>=18 || hasticket==="yes"){
    console.log("Access granted: true")}
else if (age>=18 && hasticket==="no"){
    console.log("Access granted: true")
}
else { console.log("Access granted: false")}*/
/////////////////////////////////////////////////////////////////////////////////
//13. Largest Number Finder
/*var num1 = +prompt("num1")
var num2 = +prompt("num2")
var num3 = +prompt("num3")
if (num1>=num2 && num1>=num3) {
    console.log("Largest number is:"+num1)
}
else if (num2>=num2 && num2>=num3) {
    console.log("Largest number is:"+num2)
}
else{ console.log("Largest number is:"+num3)}*/
///////////////////////////////////////////////////////////////////////////////////
//14. Salary Calculator
/*var hour = +prompt('hour')
var rate = +prompt('rate')
if (hour>=40) {
    Regular= rate * 40
    Overtime=(hour-40)*1.5
    total=Regular+Overtime
    console.log(`Regular: $${Regular}, Overtime: $${Overtime}, Total: $${total}`)}
else{
    Regular=hour* rate
    console.log(`Regular: $${Regular}, Overtime: $0, Total: $${Regular}`)
}*/
/////////////////////////////////////////////////////////////////////////////////////////////////////////
//15. BMI Calculator
/*var weight= +prompt("weight")
var height= +prompt("height")
bmi=(weight/(height*height))
if(bmi<18.5){
  var  Categorie="Underweight"
  console.log("BMI: "+bmi.toFixed(2)+ "-" + Categorie)
}
else if(bmi>=18.5&&bmi<=24.9){
  var  Categorie="Normal"
  console.log("BMI: "+bmi.toFixed(2)+ "-" + Categorie)
}
else if(bmi>=25&&bmi<=29.9){
  var  Categorie="Overweight"
  console.log("BMI: "+bmi.toFixed(2)+ "-" + Categorie)
}
else {
  var  Categorie=" Obese"
  console.log("BMI: "+bmi.toFixed(2)+ "-" + Categorie)
}*/
///////////////////////////////////////////////////////////////////////////////////////////////////////
//16. Shopping Cart Total
/*var amount= +prompt("amount")
tax= amount * 10/100
if (amount>100) {
    Discount=tax/2
    Final= amount+tax-Discount
    console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${Discount}, Final: $${Final}`)}
else {
    Final= amount+tax
    console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $0, Final: $${Final}`)}*/
    /////////////////////////////////////////////////////////////////////////////////////////
//17. ATM Simulator
/*var operation = prompt("1: Balance, 2: Withdraw, 3: Deposit");

var amount = Number(prompt("Enter amount"));

var currentBalance = 500;

switch (operation) {

    case "1":
        console.log("Your balance is: $" + currentBalance);
        break;

    case "2":
        if (amount <= currentBalance) {
            currentBalance = currentBalance - amount;
            console.log("Withdrew $" + amount);
            console.log("New balance: $" + currentBalance);
        }
        else {
            console.log("Insufficient balance");
        }
        break;

    case "3":
        currentBalance = currentBalance + amount;
        console.log("Deposited $" + amount);
        console.log("New balance: $" + currentBalance);
        break;

    default:
        console.log("Invalid operation");
}*/
///////////////////////////////////////////////////////////////////////////
//18. FizzBuzz
/*for (var i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }

}*/
////////////////////////////////////////////////////////////////////////////////////
//19. Star Pattern Printer
/*var rows = Number(prompt("Enter number of rows"));

for (var i = 1; i <= rows; i++) {

    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars);
}*/
//////////////////////////////////////////////////////////////////////////////////
//20. Sum of Digits
/*var rows = Number(prompt("Enter number of rows"));

for (var i = 1; i <= rows; i++) {

    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars);}*/
