const number = [40, 100, 1, 5, 25, 10];
const fruits = ["Banna", "apple", "Cherry", "date"];

// console.log(number.sort());
// console.log(number.sort((a, b) => a - b)); 

// console.log(fruits.sort());
// console.log(fruits.sort((a, b) => a.localeCompare(b))); 

const arr = [1, 2, 3, [4, 5, 6, [6, 7, 4]]];
// console.log(arr.flat(Infinity))

const tagsFromPosts = [
    ['javascript', 'react', 'css'],
    ['node', 'express'],
    ['css', 'html', 'react'],
]

const filterTags = new Set(tagsFromPosts.flat());

console.log(filterTags);