const array = [10,32,24,53,14,25]
//sum-8 (Using `forEach`)
let found = (value) => {
    console.log(value)
};

array.forEach(found)

//sum-9 (Filter odd Numbers) - method - 1
let odd = array.filter( sort =>  sort%2 != 0);
console.log(odd)

//method - 2
