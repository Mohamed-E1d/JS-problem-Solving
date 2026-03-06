// 1- Write a program that allow to user enter number then printit
 // Example
 // Input: 5
 // Output: 5

//   var x = window.prompt("enter ur number");
//   console.log(x);

 // 2- Write a program that take number from user then print yes if that number can divide by 3
 // and 4 otherwise print no
 // Example1
 // Input: 12 Output Yes
 // Example 2
 // Input: 9 Output No

//  var x = window.prompt('enter ur number');
//  if (x%3===0 && x%4===0) {
//      console.log('yes');

//  }
//  else{
//      console.log('no');

//  }

 // 3- Write a program that allows the user to insert 2 integers then print the max
 // Example1
 // Input: 3 5
 // Output: 5
 // Example 2
 // Input: 10 7
 // Output: 10

//  var x = window.prompt('enter ur first num');
// var y = window.prompt('enter ur second num');

//  if (x > y) {
//      console.log(x);

//  }
//  else if ( y > x ){
//  console.log(y);

// }
// else{
//      console.log(x +' = '+ y);

//  }

 // 4- Write a program that allows the user to insert an integer then print negative if it is
 // negative number otherwise print positive.
 // Example 1
 // Input: -5
 // Output negative
 // Example2
 // Input: 10
 // Output positive

 // var x = window.prompt('enter ur first num');

// if (x > 0 ) {
 //     console.log('positive');

 // }
 // else if( x < 0){
//     console.log('negative');

 // }
 // else{
 //     console.log(0);

 // }

// 5- Write a program that take 3 integers from user then print the max element
// and the min element.
// Example 1
// Input:7,8,5
// Output:
// max element = 8
// min element = 5
// Example2
// Input: 3 6 9
// Outputs:
// Max element = 9
// Min element = 3

// var x = Number(window.prompt('enter ur first num'));
// var y = Number(window.prompt('enter ur second num'));
// var z = Number(window.prompt('enter ur third num'));

// var max = x;
// var min = x;

// if (y > max) {
//     max = y;
// }
// if (z > max) {
//     max = z;
// }

// if (y < min) {
//     min = y;
// }
// if (z < min) {
//     min = z;
// }

// console.log('max element = ' + max);
// console.log('min element = ' + min);

// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd
// 7- Example 1
// Input: 8
// Output: even
// Example 2
// Input: 7
// Output: odd

// var x = window.prompt('enter ur number');
// if (x%2===0) {
//     console.log('even');
// }
// else{
//     console.log('odd');
// }

// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant
// Example1
// Input: O
// Output: vowel
// Example 2
// Input: b
// Output:
// Consonant

// var x = window.prompt('enter the chracter');
// if (x==='o' || x==='a' || x==='u' || x==='e' || x==='i' || x==='A' || x==='O' || x==='U' || x==='I' || x==='E') {
//     console.log('vowel');

// }
// else{
//     console.log('Consonant');

// }

// 9- Writeaprogramthat allowsusertoinsertintegerthenprintallnumbersbetween1to
// that’s number
// Example Input 5
// Output 1, 2, 3, 4, 5

 // var x = window.prompt('enter ur num')
 // for( i=1; i<=x; i++){
//     console.log(i);

 // }

// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.
 // Example
 // Input: 5
 // Outputs:
 // 5 10 15 20 25 30 35 40 45 50 55 60

 // var x = window.prompt('enter ur num');

 // for( i=1; i<=12; i++){

//  console.log(i*x);

 // }
 // 11- Writeaprogramthatallowstousertoinsertnumberthenprintallevennumbers
 // between 1 to this number
 // Example:
// Input: 15
 // Output: 2 4 6 8 10 12 14

 // var x = window.prompt('enter ur num');

// for( i=1; i<=x; i++){
 // if (i%2===0) {
 //     console.log(i);

 // }

 // }

 // 12- Writeaprogramthattaketwointegersthenprintthepower
 // Example:
 // Input: 4 3
 // Output: 64

 // var x = window.prompt('enter ur num');
 // var y = window.prompt('enter ur num');
 // console.log(x**y);

 // 12- Write a program to enter marks of five subjects and calculate total, average and
 // percentage.
 // Example
 // Input: - Enter Marks of five subjects:
 // 95
 // 76
 // 58
 // 90
 // 89
 // Output:-.Total marks = 435
 // Average Marks =87
 // Percentage =87

// var x = Number(window.prompt('enter the num'));
// var y = Number(window.prompt('enter the num'));
/// var z = Number(window.prompt('enter the num'));
// var g = Number(window.prompt('enter the num'));
// var h = Number(window.prompt('enter the num'));

// var total = x + y + z + h + g;
// console.log('total marks = ' + total);
// console.log('Average Marks = ' + (total/5));

/// 13-Write a program to input month number and print number of days in that
// month.
// Example:
// Input: - Month Number: 1
// Output:-. Days in Month: 31

// var x =window.prompt('enter the month number')
// if ( x==1 || x==3 || x==5 || x==7 || x==8 || x==10 || x==12) {
//     console.log('days in the month 31');

// }
// else if ( x==4 || x==6 || x==9 || x==11) {
//     console.log('days in the month 30');

// }
// else{
//     console.log('days in the month 28');

// }

// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
// Percentage >= 90%: Grad A
// Percentage >= 80%: Grad B
// Percentage >= 70%: Grad C
// Percentage >= 60%: Grad D
// Percentage >= 40%: Grad E
// Percentage < 40%: Grad F

// var x = Number(window.prompt('enter the num'));
// var y = Number(window.prompt('enter the num'));
// var z = Number(window.prompt('enter the num'));
// var g = Number(window.prompt('enter the num'));
// var h = Number(window.prompt('enter the num'));

// var total = x + y + z + h + g;
// var percentge = (total/500)*100
// if (percentge>=90) {
//     console.log('Grad A');

// }
// else if(percentge>=80){
//     console.log('Grad B');

// }
// else if(percentge>=70){
//     console.log('Grad C');

// }
// else if(percentge>=60){
//     console.log('Grad D');

// }
// else if(percentge>=40){
//     console.log('Grad E');

// }
// else if(percentge<40){
//     console.log('Grad F');

// }

// 15- Write a program to print total number of days in month
// var x =window.prompt('enter the month number')
// switch (x) {
//     case '1' :
//         console.log('31 days');

//         break;
//     case '3' :
//     console.log('31 days');

//     break;
//     case '5' :
//     console.log('31 days');

//     break;
//     case '7' :
//     console.log('31 days');

//     break;
//     case '8' :
//     console.log('31 days');

//     break;
//     case '10' :
//     console.log('31 days');

//     break;
//     case '12' :
//     console.log('31 days');

//     break;
//     case '4' :
//     console.log('30 days');

//     break;
//     case '6' :
//     console.log('30 days');

//     break;
//     case '9' :
//     console.log('30 days');

//     break;
//     case '11' :
//     console.log('30 days');

//     break;
//     default:
//         console.log('28 days');

//         break;
// }

// 16- Write a program to check whether an alphabet is vowel or consonant

// var x =window.prompt('enter the chracter')
// switch (x) {
//     case 'a':
//         console.log('vowel');

//         break;
//     case 'e':
//         console.log('vowel');

//         break;
//     case 'o':
//         console.log('vowel');

//         break;
//     case 'u':
//         console.log('vowel');

//         break;
//     case 'i':
//         console.log('vowel');

//         break;
//     case 'A':
//         console.log('vowel');

//         break;
//     case 'E':
//         console.log('vowel');

//         break;
//     case 'U':
//         console.log('vowel');

//         break;
//     case 'I':
//         console.log('vowel');

//         break;
//     case 'O':
//         console.log('vowel');

//         break;

//     default:
//         console.log('consonant');

//         break;
// }

// 17- Write a program to find maximum between two numbers
// var x = Number(window.prompt('enter the num'));
// var y = Number(window.prompt('enter the num'));
// switch (true) {
//     case x>y:
//         console.log(x);

//         break;
//     case y>x:
//         console.log(y);
//         break;
//     default:
//         console.log('equals');

//         break;
// }

// 18- Write a program to check whether a number is even or odd

// var x = Number(window.prompt('enter the num'));
// switch (true) {
//     case x%2==0:
//         console.log('even');

//         break;

//     default:
//         console.log('odd');

//         break;
// }

// 19- Write a program to check whether a number is positive or negative or zero

// var x = Number(window.prompt('enter the num'));
// switch (true) {
//     case x>0:
//         console.log('positive');

//         break;

//     case x<0:
//         console.log('negative');
//         break;
//     default:
//         console.log('zero');

//         break;
// }

// 20- Write a program to create Simple Calculator

// var x = Number(window.prompt('enter the num'));
// var y = Number(window.prompt('enter the num'));
// var z =window.prompt('enter the operator');
// switch (z) {
//     case '+':
//         console.log(x+y);

//         break;
//     case '-':
//         console.log(x-y);

//         break;
//     case '*':
//         console.log(x*y);

//         break;
//     case '/':
//         console.log(x/y);

//         break;

// }
