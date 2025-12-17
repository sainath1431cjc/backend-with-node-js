// transfer data from one file to another file : 

// const sum = (a, b) => a + b;
// const mul = (a, b) => a * b;
// const g = 9.8;
// const PI = 3.14;

// module.exports = 123;
// module.exports = "hello";

// 1) Way

// let obj = {
//   sum: sum,
//   mul: mul,
//   g: g,
//   PI: PI
// }

// module.exports = obj;

//  2) Way 

// module.exports.sum = (a, b) => a + b;
// module.exports.mul = (a, b) => a * b;
// module.exports.g = 9.8;
// module.exports.PI = 3.14;

// 3) Way

// it will work correctly with exports.method and exports.vairable because it stores they as object methods and vairable.
exports.sum = (a, b) => a + b;
exports.mul = (a, b) => a * b;
exports.g = 9.8;
exports.PI = 3.14;

// here js treats exports as normal variable but it not treat like module.treat like syntax.
exports = 10;