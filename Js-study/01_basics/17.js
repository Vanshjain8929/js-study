//Function-2 function with object and array



function calculateCartPrice(...num1){
    return num1
}

// console.log(calculateCartPrice(200,400,500))

const user = {
    username: "Vansh",
    price: 199
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and the price is ${anyobject.price}`)
}

// handleObject(user)

const myNewArray = [200,400,100,600]

function returnSecValue(getarray){
    return getarray[1]
}

console.log(returnSecValue(myNewArray))
