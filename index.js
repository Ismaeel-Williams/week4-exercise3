// TODO: Create a global variable called globalCount 
let globalCount = 0;

// TODO: Create a function that demonstrates local scope 
function demonstrateLocalScope() {
    let localCount = 0;
    console.log(localCount);
}

// TODO: Create a function that tries to modify both variables 
function modVariables() {
    globalCount++;
}

// TODO: Create a Student constructor function 
function student(name, age) {
    this.name = name;
    this.age = age;
}

// TODO: Create several student instances 
let student1 = new student("John", 20);
let student2 = new student("Angela", 22);
let student3 = new student("Matt", 21);

// TODO: Create an object literal with nested properties 
let human = {
    name: "Alien",
    address: {
        street: "00 Moon avenue",
        city: "TheMoon",
        state: "MoonState",
        zip: "00000"
    }
};