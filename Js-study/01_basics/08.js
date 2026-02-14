const Name = "Vansh"
const repoCount = 50

console.log(Name+repoCount+" Value")//outdated

//better way is by using backticks  " `` "

console.log(`hello my name is ${Name} and my repo count is ${repoCount}`)

//one more way to declare string
const gameName = new String('Vanshjain')
console.log(gameName)

console.log(gameName[0])
console.log(gameName.__proto__)

console.log(gameName.length) 
console.log(gameName.toUpperCase())
console.log(gameName.charAt(5))
console.log(gameName.indexOf('j'))

const newString = gameName.substring(0,4)
console.log(newString)

const anotherString = gameName.slice(-9,4)
console.log(anotherString)

const newString1 =  "   vansh   "
console.log(newString1)
console.log(newString1.trim())

const url = "https://Vansh.com/vansh%20jain"
console.log(url.replace('%20', '-'))