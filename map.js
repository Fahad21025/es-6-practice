// const numbers = [1,2,3,4,5,6];

// let temp = [];
// for(let i=0; i<numbers.length; i++){
//     temp.push(numbers[i]*2);

// }
// // console.log(temp);

// let newTemp = [];
// const newArray = numbers.map(number => number * 3);
// newTemp.push(...newArray);
// console.log(newTemp);

const friends = ["rahim ", "karim", "jamal", "babul", "hero alom"];
const newFriends = friends.map((friend, index) => {
    return `${index + 1} ${friend}`
});
console.log(newFriends);