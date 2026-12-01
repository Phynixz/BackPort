const fs = require("fs");
// const { add, sub, mul } = require("./math");

// console.log("welcome to backend class, this is new ");
// console.log(add(5, 7));

// console.log(sub(20, 5));
// console.log(mul(20, 5));

// ///create file
// // Synchronous Method Execution
// fs.writeFileSync("Aliko.ts", "gadget is a boy");
// console.log("i just created |Aliko");

// //Asynchronous Method Execution
// fs.writeFile(
//   "Dantat.jsx",
//   "Name: dantaa is a billioniare\n age: he is dead",
//   (error) => {
//     if (error) {
//       console.log("unable to create");
//       return;
//     }
//   },
// );

// //read file
// const data = fs.readFileSync("math.js", "utf8");
// console.log("read this file");
// console.log(data);

// //update file

// fs.appendFileSync("aliko.ts", "\ngadget don go");

// console.log("i updated melvin");

// // Reanming a file
// fs.renameSync("Dantat.jsx", "Dantata.js");

//Delete APP
// fs.unlink("Aliko.ts");

//craete a folder
fs.mkdirSync("Alhassan");

// //read the folder
