//Arrow function and this

const user = {
    username: "Vansh",
    price: 999,
    welcomeMessage: function(){
        console.log(`${this.username}, welcome to the website`)
        // console.log(this)
    }
}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this)

// function chai(){
//     console.log(this)
// }

// chai()

//Arrow function
const chai = ()=>{
    let username = "hitesh"
    console.log(this.username)
}
// chai()

// const addTwo =(num1,num2)=>{
//     return num1+num2
// }
const addTwo =(num1,num2)=> num1+num2


console.log(addTwo(3,4))