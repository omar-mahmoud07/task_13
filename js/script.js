function getIntegers(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (Number.isInteger(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(getIntegers([1, NaN, 2, 'a', 'aba'])); 

console.log(getIntegers(['Ahmed', 12, 'Mohamed', 34, 'Mahmoud', 12, 54]));

/........................................................../  
function mySlice(arr, start, end) {
    let result = [];

    if (end === undefined) {
        end = arr.length;
    }

    for (let i = start; i < end; i++) {
        result.push(arr[i]);
    }

    return result;
}

console.log(mySlice([1, 2, 3, 4, 5], 1, 4));

/........................................................../  
function largestNumbers(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let max = arr[i][0];

        for (let j = 0; j < arr[i].length; j++) {
            if (arr[i][j] > max) {
                max = arr[i][j];
            }
        }

        result.push(max);
    }

    return result;
}

console.log(largestNumbers([[1, 2, 3, 4], [45, 73, 12], [13, 13, 10]]));

/........................................................../  
function abbreviate(word) {
    if (word.length <= 10) {
        return word;
    }

    return word[0] + (word.length - 2) + word[word.length - 1];
}

console.log(abbreviate("word"));

console.log(abbreviate("internationalization"));

console.log(abbreviate("pneumonoultramicroscopicsilicovolcanoconiosis"));

/........................................................../  
function checkString(str) {
    let obj = {};

    for (let char of str) {
        if (obj[char]) {
            obj[char]++;
        } else {
            obj[char] = 1;
        }
    }

    let values = Object.values(obj);

    return values.length === 2 && values[0] === 2 && values[1] === 2;
}

console.log(checkString("ASSA"));

console.log(checkString("STTO"));

console.log(checkString("FFEE"));

/........................................................../ 
function checkWinner(board) {

    for (let i = 0; i < 3; i++) {
        if (
            board[i][0] === board[i][1] &&
            board[i][1] === board[i][2]
        ) {
            return board[i][0];
        }
    }

    for (let i = 0; i < 3; i++) {
        if (
            board[0][i] === board[1][i] &&
            board[1][i] === board[2][i]
        ) {
            return board[0][i];
        }
    }

    if (
        board[0][0] === board[1][1] &&
        board[1][1] === board[2][2]
    ) {
        return board[0][0];
    }

    if (
        board[0][2] === board[1][1] &&
        board[1][1] === board[2][0]
    ) {
        return board[0][2];
    }

    return "No Winner";
}

// Example 1
let board1 = [
    ["X", "X", "X"],
    ["O", "O", "X"],
    ["O", "X", "O"]
];

console.log(checkWinner(board1)); 

// Example 2
let board2 = [
    ["O", "X", "X"],
    ["X", "O", "X"],
    ["X", "X", "O"]
];

console.log(checkWinner(board2)); 
 
/........................................................../  
function firstLastIndex(arr, char) {
    let first = -1;
    let last = -1;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === char) {

            if (first === -1) {
                first = i;
            }

            last = i;
        }
    }

    return [first, last];
}

console.log(firstLastIndex(['h', 'e', 'l', 'l', 'o'], 'l'));

console.log(firstLastIndex(
['c','i','r','c','u','m','l','o','c','u','t','i','o','n','n','n'],
'c'
));

/........................................................../  
function consecutiveSum(arr, target) {

    for (let i = 0; i < arr.length; i++) {

        let sum = 0;

        for (let j = i; j < arr.length; j++) {

            sum += arr[j];

            if (sum === target) {
                return true;
            }
        }
    }

    return false;
}

console.log(consecutiveSum([1, 2, 3, 4, 5], 7));

console.log(consecutiveSum([1, 2, 3, 4, 5], 10));