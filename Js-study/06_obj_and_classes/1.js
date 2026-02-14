const User = {
    username: "Vansh jain",
    loginCount: 8,
    signedIn: "true",

    getUserDetails: function(){
        // console.log("Got user details from data base");
        console.log(`username: ${this.username}`);
        
    }
}
// console.log(user.username)
// console.log(user.getUserDetails())

function user(username,loginCount,signedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.signedIn = signedIn;

    this.greeting = function(){
        console.log(`Welcome ${this.username}`)
    }

    // return this;
}

const userOne = new user("Vansh",4,"true")
const userTwo = new user("Hitesh",6,"false")

console.log(userOne)
console.log(userTwo)