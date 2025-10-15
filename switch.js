let day =3;
switch (day){
    case 1:
        console.log("Today is Monady");
        break;
        case 2:
            console.log("Today is Tuesday");
            break;
            case 3:
                console.log("Today is Wednesday");
                break;
                case 4:
                    console.log("Todat is Thursday");
                    break;
                    case 5:
                        console.log("Today is Friday");
                        break;
                        case 6:
                            console.log("Today is Saturaday");
                            break;
                            case 7:
                                console.log("Today is Sunday");
                                break;
                                default:
                                console.log("Invalid day");
};

for(let step = 0; step < 5; step++) {
    console.log("Walking each one step");
}
let n = 0;
let x = 0;
while (n < 3){
    n++;
    x +=n;
    console.log(x);
}
let i = 0;
do {
    i += 1;
    console.log( "Value of i",i);
} while (i < 5);
function greet(name) {
    console.log(`Hello, ${name}!`);
}
greet("Sonu")
const greet2 = function(name) {
    console.log('Hello', name ,"How are you?");
};
greet2("prakash")
const greet3 = (name)=>{console.log('Hello', name);};

greet3("Abi")
function sum(a,b) {
    return a+b;
}

console.log(sum(5,6));
console.log(sum('hi','there'));

let fruits=["Apple","Banana","Cherry"];
console.log(fruits);
fruits.push("Orange");
console.log(fruits);
fruits.pop();
console.log(fruits);
fruits.unshift("Grapes");
console.log(fruits);
fruits.shift();
console.log(fruits);
fruits.splice(2,0, "Lemon","Kiwi");
console.log(fruits);
 
fruits.splice(0, 1);

const citrus = fruits.slice(1);
console.log(citrus);
let b = [1,2,3];
let c = [4,5,6];
const a = b.concat(c);
console.log(c,...b);

let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    occupation: "Software Developer",
};
console.log(person);
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.occupation);