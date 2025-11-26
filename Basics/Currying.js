// const sum = (a, b, c) => a + b + c;

// const curry = (fn) => {
//   return function (a) {
//     return function (b) {
//       return function (c) {
//         return fn(a, b, c);
//       };
//     };
//   };
// };

// const curried = curry(sum);
// // console.log(curried)

// // console.log(curried(1)(2)(3));

// const curr = curried(1);
// const curr2 = curr(2);
// const curr3 = curr2(3);

// console.log(curr3);

//use case
const log = (type) => {
  return function (message) {
    console.log(`Type: ${type} , meesage:${message}`);
  };
};

const info = log("INFO");
const warning = log("WARNING");
const error = log("ERROR");

console.log(info("It is raining"));
console.log(warning("There is thunder and lightnig"));
console.log(error("An error has occurred"));
