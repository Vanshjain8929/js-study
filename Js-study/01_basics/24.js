//High order array loop 

//for-of loop
const arr = [1,2,3,4,5]
for (const num of arr) {
    // console.log(num)
}

const greeting = "Hello world!"
for (const greet of greeting) {
    // console.log(`Each char is ${greet}`)
}

//Map
const map = new Map()
map.set('IN',"India")
map.set('USA',"United states of America")
map.set('Fr',"France")

// console.log(map)

for (const [key,value] of map) {
    // console.log(key,':-',value)   
}

const myObj = {
    js:'javascript',
    cpp:'c++',
    rb:'ruby',
    swift:'swift by apple'
}

for (const key in myObj) {
    // console.log(`${key} is shortcut of ${myObj[key]}`) 
}


//ForEach LOOP
const coding =["js","ruby","java","python","cpp"]

coding.forEach(function (val){
    // console.log(val)
})

coding.forEach((val)=>{
    // console.log(val)
})

function printMe(item){
    // console.log(item)
}

coding.forEach(printMe)

coding.forEach((item,index,arr)=>{
    // console.log(item,index,arr)
})

const myCoding = [
    {
        langName:"Javascript",
        langFile:"js"
    },
    {
        langName:"Java",
        langFile:"java"
    },
    {
        langName:"python",
        langFile:"py"
    }
]
myCoding.forEach((item)=>{
    console.log(`${item.langFile} is used for ${item.langName}`)
})
