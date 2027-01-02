let point = 10;
point ++;
console.log(point)

point += 5
console.log(point);

console.log(4 < 5);
console.log(4 > 5);
console.log(10 >= 15);
console.log(10 <= 15);

const age = Number(prompt("Enter your age"))
if(age < 18){
  console.log("You can't vote till you're 18")
}else if(age >= 18){
  console.log("Youre Eligible to vote at the moment")
}

const result = Number(prompt("Enter Result Number"))

if (result >= 70){
  console.log('You got A')
}
else if(result >= 60 && result < 70){
  console.log("You got B")
} 
else if(result >= 50 && result < 60) {
  console.log("You got c")
}
else if(result >= 45 && result < 50){
  console.log("you got D")
}
else if(result < 45){
  console.log("You got F")
}

const userName = prompt("Enter your Username")
const password = prompt("Enter Password")

if(userName === 'Abusufiyan' && password === 'Abusufiyan'){
  console.log("loggedIn");
} else{
  console.log("Access Denied")
}

const Day = prompt("Enter Todays Date")
if(Day === 'saturday' || Day === 'sunday'){
  console.log("Today is a bright day")
}else{console.log("its a WeekDays")}

if(!Day){
  console.log("Okay")
}