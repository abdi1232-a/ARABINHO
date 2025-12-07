 // =====================================================
// 1. Creating Objects Using Object Literal
// =====================================================

// Q1 Student
const student = { name: "Amina",
     age: 20,
      course: "Data Science" };
console.log(student);

// Q2 Car
const car = { brand: "Toyota", model: "Corolla", year: 2020 };
console.log(car);

// Q3 Mobile Phone
const phone = { company: "Samsung", storage: "128GB", battery: "85%" };
console.log(phone);


// =====================================================
// 2. Using Constructor Functions
// =====================================================

// Q1 Employee Constructor
function Employee(name, salary, role) {
  this.name = name;
  this.salary = salary;
  this.role = role;
}
const emp = new Employee("Khalid", 500, "Manager");
console.log(emp);

// Q2 Product Constructor
function Product(name, price, inStock) {
  this.name = name;
  this.price = price;
  this.inStock = inStock;
}
const laptop = new Product("Laptop", 1200, true);
console.log(laptop);

// Q3 Book Constructor
function Book(title, author, pages) {
  this.title = title;
  this.author = author;
  this.pages = pages;
}
const myBook = new Book("JavaScript Basics", "John Doe", 250);
console.log(myBook);


// =====================================================
// 3. Creating Objects Using ES6 Class
// =====================================================

// Q1 Teacher Class
class Teacher {
  constructor(name = "Fatima", subject = "Math", experience = 5) {
    this.name = name;
    this.subject = subject;
    this.experience = experience;
  }
}
const teacher = new Teacher();
console.log(teacher);

// Q2 BankAccount Class
class BankAccount {
  constructor(accountNumber, ownerName, balance) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = balance;
  }
}
const acc = new BankAccount("AC12345", "Abdirahman", 3000);
console.log(acc);

// Q3 Animal Class
class Animal {
  constructor(type, color, age) {
    this.type = type;
    this.color = color;
    this.age = age;
  }
}
const cat = new Animal("Cat", "White", 2);
console.log(cat);


// =====================================================
// 4. Accessing & Updating Elements
// =====================================================

// Q1 Laptop Update
const laptopObj = { brand: "Dell", ram: "8GB", price: 700 };
console.log(laptopObj.brand);
laptopObj.ram = "16GB";
console.log(laptopObj);

// Q2 User Profile Update
const user = { username: "Ali2025", email: "ali@example.com", age: 22 };
console.log(user.email);
user.email = "aliNew@example.com";
console.log(user);

// Q3 Hotel Room Update
const room = { roomNumber: 105, price: 50, type: "Single" };
console.log(room.price);
room.price = 40;
console.log(room);


// =====================================================
// 5. Adding New Elements (Dot & Bracket)
// =====================================================

// Q1 Car Object Add Keys
const car2 = { brand: "Honda", model: "Civic", year: 2019 };
car2["owner"] = "Omar";
car2["last-service-date"] = "2025-01-01";
console.log(car2);

// Q2 Student Object Add Key
const stu = { name: "Maryam", grade: "A", school: "Afaroo Academy" };
stu.favoriteSubject = "Physics";
console.log(stu);

// Q3 Shop Item Add Discounts
const item = { itemName: "Milk", price: 2, category: "Food" };
item["discount"] = 30;
item["discount-percentage"] = 10;
console.log(item);


// =====================================================
// 6. Iterating Through Objects
// =====================================================

// Q1 Menu Object
const menu = { burger: 2, pizza: 3, juice: 3 };
for (let item in menu) {
  console.log(item, menu[item]);
}

// Q2 City Object
const city = { name: "Mogadishu", mayor: "Hassan", area: "200 sq km" };
for (let key in city) {
  console.log(key, city[key]);
}

// Q3 Classroom Schedule
const schedule = {
  math: "8:00 AM",
  english: "10:00 AM",
  science: "1:00 PM"
};
for (let subject in schedule) {
  console.log(subject, schedule[subject]);
}


// =====================================================
// 7. JSON Conversions
// =====================================================

// Q1 Movie → JSON
const movie = { title: "Inception", duration: "2h 30m", rating: 9 };
const movieJSON = JSON.stringify(movie);
console.log(movieJSON);

// Q2 JSON → Object
const jsonStr = '{"name":"Sara","age":25,"country":"Kenya"}';
const obj = JSON.parse(jsonStr);
for (let key in obj) {
  console.log(key, obj[key]);
}

// Q3 Convert Weather → JSON → Object
const weather = { temperature: 32, humidity: "70%", condition: "Sunny" };
const weatherJSON = JSON.stringify(weather);
const finalObj = JSON.parse(weatherJSON);
console.log(finalObj)