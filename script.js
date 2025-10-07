const prompt = require('prompt-sync')();

// Number 1
function removeEven(arr){
    return arr.filter(num => num % 2 !== 0)
}

let ar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let R = removeEven(ar)
console.log(R)

// Number 2
function removeDuplicates(arr){
    return[...new Set(arr)]
}

let a = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10]
let D = removeDuplicates(a)
console.log(D)

// Number 3
function check(arr, num){
    return arr.includes(num)
}

console.log(check([1, 2, 3, 4, 5],3))
console.log(check([1, 1, 2, 1, 1],3))
console.log(check([5, 5, 5, 6],5))
console.log(check([1],5))

// Number 4
function numObj(arr){
    return arr.map(num => {
        return { [num.toString()]: String.fromCharCode(num) }
    })
}

console.log(numObj([118, 117, 120]))
console.log(numObj([101, 121, 110, 113, 103]))