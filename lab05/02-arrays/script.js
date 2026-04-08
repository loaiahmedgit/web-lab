const array = [
    [2, 3],
    [34, 89],
    [55, 101, 34],
    [34, 89, 34, 99],
];

function flatten(array) {
    return array.flat();
}

function sorted(array) {
    return array.sort((a, b) => b - a);
}

function Max(array) {
    return Math.max(...array);
}

function square(array) {
    return array.map(x => Math.sqrt(x));
}

function total(array) {
    return array.reduce((sum, x) => sum + x);
}

function average(array) {
    return total(array) / array.length;
}

function sum40(array) {
    return array.filter(x => x > 40).reduce((sum, x) => sum + x);
}

function distict(array) {
    return [...new Set(array)];
}


