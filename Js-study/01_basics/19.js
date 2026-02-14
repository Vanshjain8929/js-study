//immediately invoked function epression (function defination)(function call)

// function chai(){
//     console.log(`DB connected`)
// }
// chai()

(function chai(){
    console.log(`DB connected`)
})();

( (name)=>{
    console.log(`Db connected two ${name}`)
})('Vansh');

