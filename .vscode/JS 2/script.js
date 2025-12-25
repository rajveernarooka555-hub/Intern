let i = 0;
let j = 0
while (i < 4) {
    i = i + 1;
    console.log(i);
}

do {
    j = j + 2;
    console.log(j);
} while (j < 9)

console.log(i);
console.log(j);

for (let i = 0; i < 4; i++) {
    console.log(i);
}


console.log(i);

for (let i = 10; i <= 30; i++) {
    if (i % 2 === 0) {
        console.log(`${1},`);
    }
}

let fruits = ["Apple", "Mango", "Banana", "Pineapple"]
console.log(fruits);

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

for (let a = 0; a <= fruits.length - 1; a++) {
    console.log(fruits[a]);
}
//Destructuring of Array
const [fruit1, fruit2, fruit3, fruit4] = fruits

const [, fruit, ...rest] = fruits
const [, y, x] = fruits
console.log(fruits1);
console.log(fruits2);
console.log(fruits3);
console.log(fruits4);
console.log(fruit);
console.log(rest);
console.log(x);

let abc = [1, 2, 3, 4]
let xyz = [5, 6, 7]

// def = [1,2,3,4,5,6,7]

//Spread operator
let def = [...abc, ...xyz]
console.log(def);

let animal = {
    name: "Rabbit",
    type: "Carnivorus",
    color: "white"
}
let { name: animalName, type, color, population = 1 } = animal
console.log(animalName);
console.log(type);
console.log(color);
console.log(population);

let rabbit = { ...animal }
console.log(rabbit);
rabbit.color = "black"
console.log(rabbit.color);