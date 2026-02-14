//Functions

function sayMyName(){
    console.log("V")
    console.log("A")
    console.log("N")
    console.log("S")
    console.log("H")
}

// sayMyName()

// function addTwoNumber(number1, number2){
//     console.log(number1+number2)

// }

// addTwoNumber(3,4)
// addTwoNumber(3,"4")

function addTwoNumber(number1, number2){
    return (number1+number2)

}

// const result = addTwoNumber(3,5)
// console.log("result:",result)

function loginUserMessage(username){
    if(!username){
        console.log("Please enter a user name")
        return
    }
    return `${username} just logged in`

}

function loginUserMessage2(username="sam"){
    if(!username){
        console.log("Please enter a user name")
        return
    }
    return `${username} just logged in`

}

console.log(loginUserMessage())
console.log(loginUserMessage2())