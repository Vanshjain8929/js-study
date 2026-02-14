//Loops
// for(let i = 0; i<10; i++){
//     console.log(i)
// }

// for(let i = 0; i<=10; i++){
//     console.log(`outer loop val: ${i}`)
//     for(let j = 0; j<=10; j++){
//         console.log(`${i} * ${j} = ${i*j}` )
//     }
// }

const myArray = ["flash","batman","superman"]
for (let i = 0; i < myArray.length; i++) {
    // console.log(myArray[i]);
    
}

for (let i = 0; i <= 20; i++) {
    // console.log(`value of i is ${i}`)
    if(i==5){
        // console.log("detected 5")
        break;
    }
    
}
// console.log("outside loop")

for (let i = 0; i <= 20; i++) {
    if(i==5){
        console.log("5 detected")
        continue;
    }
    console.log(`value of i is ${i}`)
    
}