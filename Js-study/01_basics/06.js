const Id = Symbol('123')
const anotherId = Symbol('123')

console.log(Id === anotherId)

//reference(non primitive datatypes)
// Array, object, Functions

const Heros = ["A","B","C"]

let myobj={
    Name:"Vansh",
    age:20,
    class:"CSE-A",
}

const myFunction=function(){
    console.log("Hello World");
}