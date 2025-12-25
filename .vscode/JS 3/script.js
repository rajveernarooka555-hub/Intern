//Function Decleration
function sum(...param) {
    console.log(param);

    for (let i = 0; i < param.length; i++) {
        sum = sum + param[i]
    }
    return sum
}

console.log(sum(4, 5));
console.log(sum());
console.log(sum(4));
console.log(sum(4, 5, 6));
console.log(sum(4, 5, 6, 7, 8));
// Function  expression
let greet = function (greeting) {
    "use strict"
    //console.log(this);
    return function (name) {
        console.log(`${greeting} ${name}`);

    }
}

greet("Good Morning.")("Rajveer")

//Arrow function 
let meet = () => { return ("Lets Meet") }
console.log(meet());

function calcAge(birthyear) {
    return 2035 - birthyear
}
console.log(calAge(2000));

//Function written inside an object is called Methods
//let birthyear = 2000
let student1 = {
    fName: "Kunal",
    lName: "Kant",
    birthyear: 2003,
    calcAge: function () {
        return 2035 - this.birthyear
    },
    fullName: function () {
        return (this.fName + "" + this.lname)
    }
}
console.log(student1.calcAge());
console.log(student1);

let student2 = { ...student1 }
console.log(student2);

student2.birthyear = 2010
student2.fName = "Monoj"
console.log(student2);
console.log(student2.calcAge());
console.log(student1.fullName());
console.log(student2.fullName());

// Function returning another function