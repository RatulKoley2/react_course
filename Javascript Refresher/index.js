const numArray = [1, 2, 3, 4, 5];
const numArray2 = [1, 1, 2, 3, 2, 4, 4, 5];
let transformToObjects = (numArray) => {
    return numArray.map((item) => {
        return { val: item }
    });
};
console.log(transformToObjects(numArray));


let doubleAndFilterEven = (numArray) => {
    return numArray
        .filter((item) => {
            return item % 2 == 0
        })
        .map((item) => {
            return item * 2;
        })
}

console.log(doubleAndFilterEven(numArray));


let sumOfSquaresOfOdds = (numArray) => {
    return numArray.filter((item) => item % 2 != 0)
        .map((item) => item * item)
        .reduce((accumulator, currentValue) => {
            return accumulator + currentValue
        }, 0)
}
console.log(sumOfSquaresOfOdds(numArray));

let words = ["Hello", " ", "World", "!"];

let concatWords = (words) => {
    return words.reduce((acc, act) => {
        return acc + act
    }, "")
}
console.log(concatWords(words));


let uniqueArray = (numArray2) => {
    return
}