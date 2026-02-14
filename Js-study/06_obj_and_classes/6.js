//Inheritance


class User{
    constructor(username){
        this.username = username;
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }
}

class Teacher extends User{
    constructor(username,email,password){
        super(username);
        this.email = email;
        this.password = password;
    }

    addCourse(){
        console.log(`this course was added by ${this.username}`);
    }
}

const chai = new Teacher("Vansh","vansh@","123");
chai.addCourse()
chai.logMe()

const Tea = new User("Hitesh");
Tea.logMe();