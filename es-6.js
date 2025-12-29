// array and object destructuring
const array = [1,2,3,4,5];
const [first, secound, ...rest]= array;
console.log(first);
console.log(rest);

const obj = {a:1, b:2, c:3, d:4};
const {a,b, ...others}= obj;
console.log(a);
console.log(others);
// arrow functions
const add = (x,y) => x+y;
console.log(add(5,3));

// template literals
const name = "john";
const greeting = `Hello, ${name}!`;
console.log(greeting);

// default perameters
function multiply(x, y=2){
    return x*y;
}
console.log(multiply(5));
console.log(multiply(5,3));

// spread operator
const rr1 = [1,2,3];
const rr2 = [4,5,6];
const combined = [...rr1, ...rr2];
console.log(combined);
const obj1 = {x:1, y:2};
const obj2 = {z:3, w:4};
const merged = {...obj1, ...obj2};
console.log(merged);