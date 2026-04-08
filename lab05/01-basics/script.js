// print odd numbers between 1 and 100
let i = 1;
while (i >= 1 && i <= 100) {
    if (i % 2 !== 0) {
        console.log(i);
    }

    i += 1;
}

// print odd numbers between 1 and 100
for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

const cars = ["Toyota", "Honda", "BMW"];

// add "Volvo" to the end of cars
cars.push("Volvo");

// add "Mercedes" to the beginning of cars
cars.unshift("Mercedes");

function show(array) {
    for (const x of array) {
        console.log(x);
    }
}

// show cars
show(cars);

// sort cars
cars.sort();

// show cars
show(cars);