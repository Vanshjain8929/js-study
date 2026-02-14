//Objects

const mySym = Symbol("Key1")
const jsUser = {
    name: "Vansh",
    "FullName":"VanshJain",
    [mySym]: "mykey1",
    age: 20,
    location: "h-19,delhi",
    email: "vanshj@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday","Saturday"]
}

// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["FullName"])
// console.log(jsUser[mySym])

jsUser.email = "ansh@gmaail.com"
// Object.freeze(jsUser)
jsUser.email = "ansh@chatgpt.com"
// 
jsUser.greeting = function(){
    console.log("Hello js user")
}

jsUser.greeting2 = function(){
    console.log(`Hello js user ${this.name}`)
}

console.log(jsUser.greeting())
console.log(jsUser.greeting2())




