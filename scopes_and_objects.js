// TODO: Create a global variable called globalCount 
let globalCount = 10;

// TODO: Create a function that demonstrates local scope 
function demonstrateLocalScope(){
  let localCount = 5;
  console.log("Global Count:", globalCount);
  console.log("Local Count:", localCount);
}
demonstrateLocalScope();

// TODO: Create a function that tries to modify both variables 
function modifyBothVariables(){
  globalCount++;
  let localCount = 20;
  localCount++;
  console.log("Modified Global Count:", globalCount);
  console.log("Modified Local Count:", localCount);
}
modifyBothVariables();

// TODO: Create a Student constructor function 
function Student(name, age, course){
  this.name = name;
  this.age = age;
  this.course = course;
}

// TODO: Create several student instances 
let Student1 = new Student("Siya", 22, "Software Development");
let Student2 = new Student("Ave", 19, "Electrical Engineering");
let Student3 = new Student("Roundy", 20, "Python");

console.log(Student2.course);
console.log(Student3.name);

// TODO: Create an object literal with nested properties
let StudentDetails = {
  name : "Siya",
  age : 22,
  course : "Software Development",

  address: {
    city: "Cape Town",
    province: "Western Cape"
  }
}
console.log(StudentDetails.course);
console.log(StudentDetails.address.province);
