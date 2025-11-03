const myMap = new Map();

myMap.set("name", "Nishan chowdhury");
myMap.set("age", 22);
myMap.set("city", "Rajshahi");

console.log(myMap.get('name'));
console.log(myMap.get('age'));

console.log(myMap.has('city'));
console.log(myMap.has('country'))

myMap.delete('city');
console.log('city search', myMap.has('city'))

console.log(myMap.size);

for (const [key, value] of myMap) {
    console.log('ínformation', key, value);
}
// myMap.clear();
// console.log(myMap)