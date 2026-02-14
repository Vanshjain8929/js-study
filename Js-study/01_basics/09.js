//Number
const scor = 400

const balance = new Number(100)
console.log(balance)

console.log(balance.toString)

console.log(balance.toFixed(2))


const otherNumber = 23.8966
console.log(otherNumber.toPrecision(3))

const hundred = 1000000
console.log(hundred.toLocaleString())
console.log(hundred.toLocaleString('en-IN'))

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++Maths++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(Math)

console.log(Math.abs(-4))

console.log(Math.round(4.3))
console.log(Math.ceil(4.3))
console.log(Math.floor(4.9))

console.log(Math.min(3,4,6,8))
console.log(Math.max(3,4,6,8))

console.log(Math.random())
console.log(Math.random()*10)
console.log(Math.floor((Math.random()*10))+1)

const min=10
const max=20
console.log(Math.floor(Math.random()*(max-min+1)+min))