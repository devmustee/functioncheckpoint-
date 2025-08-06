// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, value) => sum + value, 0);
}

// 7. Filter Array (example: filter numbers greater than a threshold)
function filterArray(arr, conditionFunc) {
    return arr.filter(conditionFunc);
}

// Example usage:
// filterArray([1, 2, 3, 4, 5], num => num > 3);  // returns [4, 5]
