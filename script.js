// Person constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Adding greet() to Person prototype
Person.prototype.greet = function () {
  console.log(`Hello, my name is ${this.name}, I am ${this.age} years old.`);
};

// Employee constructor function
function Employee(name, age, jobTitle) {
  // Inherit name and age from Person
  Person.call(this, name, age);

  this.jobTitle = jobTitle;
}

// Inherit prototype (IMPORTANT)
Employee.prototype = Object.create(Person.prototype);

// Fix constructor pointer
Employee.prototype.constructor = Employee;

// Adding jobGreet() to Employee prototype
Employee.prototype.jobGreet = function () {
  console.log(
    `Hello, my name is ${this.name}, I am ${this.age} years old, and my job title is ${this.jobTitle}.`
  );
};

// Do not change this line
window.Person = Person;
window.Employee = Employee;

