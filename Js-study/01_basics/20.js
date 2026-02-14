//Control flow
//1) IF statement
const isUserLoggedIn = true;

// if(isUserLoggedIn){
//     console.log("yes user is logged in")
// }


// if(2=="2"){
//     console.log("executed")
// }
// if(2==="2"){
//     console.log("executed")
// } 

// const temperature = 41
// if(temperature < 50){
//     console.log("temp is less than 50")
// }else{
//     console.log("temp is greater than 50")
// } 

// const balance =1000

// if(balance<500){
//     console.log("less than 500")
// }else if(balance<750){
//     console.log("less than 750")
// }else if(balance<900){
//     console.log("less than 900")
// }else{
//     console.log("less than 1200")
// }

// const userLoggedIn = true;
// const debitCard = true;

// if(userLoggedIn && debitCard){
//     console.log("Allow to buy course")
// }

const emptyobj = {}

if(Object.keys(emptyobj).length===0){
    console.log("empty object")
}

let val1;
// val1 = 5 ?? 10;
val1 = undefined ?? 10
console.log(val1)

//Terniary operator

const iceteaPrice = 100
iceteaPrice <=80 ? console.log("less than 80") : console.log("more than 80")
