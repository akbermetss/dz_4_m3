//Task 1
let array = [78, 15, 25, 3, 46];
console.log( "First massive: " + array);
console.log("Number is added to the end of massive " + array.push(32)); //добавить число в конец массива
console.log("First number is deleted " + array.shift());  //удалить число из начала массива
let evenN = array.filter(num => num % 2 === 0);
console.log("Even numbers are: " + evenN);
console.log("Sorted numbers: " + array.sort((a, b) => a - b));

let sum = array.reduce((total, num) => total + num, 0);
let average = sum / array.length;
console.log("Average number is: " + average);

let multipliedTo5 = array.map(num => num * 5);
console.log("Every number is multiplied to 5: ", multipliedTo5);

//Task 2

let favorite = [ 
    {name: "Rose", age: 28, role: "vocalist",},
    {name: "Wi Ha-Joon", age: 34, role: "actor",},
    {name: "Ann Hathaway", age: 43, role: "actress",},
    {name: "Lana Del Ray", age: 40, role: "singer",},
    {name: "Jackie Chan", age: 71, role: "actor",},
    {name: "Jeff Bezos", age: 61, role: "entrepreneur",},
    {name: "James Donaldson", age: 27, role: "youtuber",},
    {name: "Princess Diana", age: 36 , role: "princess",},
    {name: "Chyngyz Aitmatov", age: 80 , role: "writer",},
    {name: "Kendall Jenner", age: 30 , role:"model",},
]
const names = favorite.map(person => person.name);
console.log("Только имена:", names);

const whois = favorite.map(
  person => `${person.name} is a ${person.role}`
);
console.log("Форматированные строки:", whois);

const oldest = favorite.reduce((max, person) =>
  person.age > max.age ? person : max
);

const youngest = favorite.reduce((min, person) =>
  person.age < min.age ? person : min
);

console.log("Самый старший:", oldest);
console.log("Самый младший:", youngest);

const ageDifference = oldest.age - youngest.age;
console.log("Разница в возрасте:", ageDifference);

const little = favorite.some(person => person.age < 18);
console.log("Есть ли несовершеннолетний:", little);

const over20 = favorite.filter(person => person.age > 20);
console.log("Старше 20 лет:", over20);
