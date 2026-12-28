// // primitive
// let string = "123";
// let num = 123;
// let isActive = true;
// let error = null;
// let oqwidjoqwijciwqu = undefined;

// let num2 = num;
// num = 1000000;

// // console.log(num2);

// // everything else: reference
// const scores = [1, 2, 3, 4];
// const person = {
//   id: 1,
//   name: "Joe",
//   age: 0,
// };

// const personCopy = { ...person };
// person.age = 1;
// // console.log(personCopy)
// // console.log(person.age)

// const cart = ["keyboard", "mouse"];
// const backup = cart;

// backup.push("monitor");
// // console.log(backup)

// // console.log(cart  === backup)
// // console.log(cart);
// const arr1 = [1, 2, 3];

// // spread
// const arr2 = [...arr1];
// // console.log(arr2 === arr1)

// // shallow vs deep copy

// const student1 = {
//   id: 1,
//   name: "Joe",
//   address: {
//     street: "123 Main Str",
//   },
// };

// const student2 = { ...student1 }; // shallow copy: only copies the first level
// student1.name = "John"; // won't affect student 2
// student1.address.street = "456 Main Str"; // will affect student 2
// // console.log(student2);

// // console.log(student1 === student2); // false
// // console.log(student1.address === student2.address); // true

// function writeStudent(student: any) {
//   student.name = "New Name";
// }
// writeStudent(student1);
// // console.log(student1);

// let value = "qoiwej";
// value = "123123123";
// value = "qwdoiqwjodiwq";

// const constant = "12313123";
// // constant = "1241241"

// const values = [1, 2, 3, 4, 5];
// // values.push(6)
// values[0] = 10000;
// // values = [1,2,3,4,5,6] // can't reassign
// // console.log(values)

// let a = "a";
// if (true) {
//   let b = "b";
//   if (true) {
//     let c = "c";
//     if (true) {
//       let d = "d";
//       if (true) {
//         let e = "e";
//         // console.log(a, b, c, d, e);
//       }
//     }
//   }
// }
// // console.log(a);
// let number = 10;

// // if(!false){
// //   console.log("yes it triggered")
// // } else {
// //   console.log("no");
// // }

// const quantity = 0;
// // let label = "";
// // if(quantity > 0){
// //   label = "In Stock";
// // } else {
// //   label = "Sold out";
// // }

// // conditional operator / ternary operator
// const label = quantity > 0 ? "In Stock" : "Sold Out";
// // console.log(label);

// const product = {
//   id: 1,
//   title: "Essence Mascara Lash Princess",
//   description:
//     "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
//   category: "beauty",
//   price: 9.99,
//   discountPercentage: 10.48,
//   rating: 2.56,
//   stock: 99,
// };
// // destructure
// const { discountPercentage, title, price, stock } = product;

// console.log(
//   "Product " +
//     title +
//     " is only $" +
//     price +
//     ". there are still " +
//     stock +
//     "available" +
//     " buy now at a discount of " +
//     discountPercentage +
//     "%.",
// );

// // string literal / string interpolation / template literal
// function foo() {
//   return 1 + 1 + 1 + 1;
// }

// // console.log(`discount at ${discountPercentage}`);
// console.log(
//   `Product ${title} is only $${price}. There are still ${stock} left. Buy now at ${discountPercentage}% discount.`,
// );

// type Size = "S" | "M" | "L" | "XL";
// const size: Size = "M";
// function checkSize(size: Size) {
//   // if else alternative
//   switch (size) {
//     case "S":
//       console.log("small");
//       break;
//     case "M":
//       console.log("medium");
//       break;
//     default:
//       break;
//   }
// }
// checkSize(size);

// try {
// } catch (err) {
// } finally {
// }

// interface Human {
//   id: number;
//   address?: {
//     street: string;
//     zip: string;
//     country: string;
//   };
// }
// const human: Human = {
//   id: 1,
//   address: {
//     street: "123 main",
//     zip: "10001",
//     country: "US",
//   },
// };

// console.log(human.address?.street)

// const obj1111 = {

// }
