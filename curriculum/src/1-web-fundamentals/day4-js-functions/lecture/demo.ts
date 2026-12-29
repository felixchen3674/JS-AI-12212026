// function sum(a: number, b: number): number {
//   return a + b;
// }

// // arrow function
// const multiply = (a: number, b: number): number => {
//   return a * b;
// };

// const foo = () => {
//   return "foo's return value";
// };

// // console.log(foo);
// // console.log(foo());

// const sayHi = (name: string) => {
//   return `Hi, ${name}`;
// };

// const hof = (callbackFn: (name: string) => string, arg: string) => {
//   callbackFn(arg);
// };

// // hof(sayHi);
// hof(sayHi, "Joe");

// // const x = () => {
// //   return (a:number,b:number) => {
// //     return ()=>{

// //     };
// //   }
// // }

// // x()(1,2)()

// const outer = () => {
//   let secret = 0;
//   const inner = () => {
//     // console.log(secret);
//     return secret;
//   };

//   return inner;
// };

// // const inner = outer();
// // console.log(inner());

// const counterGenerator = () => {
//   let count = 0;
//   return {
//     get: () => {
//       return count;
//     },
//     add: () => {
//       count += 1;
//     },
//     reset: () => {
//       count = 0;
//     },
//   };
// };

// const counter1 = counterGenerator();
// counter1.add();
// counter1.add();
// counter1.add();
// const counter2 = counterGenerator();
// // console.log(counter2.get());

// const limiterFn = (callbackFn: (...args: any[]) => void, limit: number = 3) => {
//   let time = 0;

//   return (...args: any[]) => {
//     if (time >= limit) {
//       throw new Error("limit exceeded");
//     }
//     time++;
//     return callbackFn(...args);
//   };
// };

// const limitedHello = limiterFn(() => console.log("hello"));
// const limitedGoodbye = limiterFn(() => console.log("goodbye"));

// // limitedGoodbye()
// // limitedGoodbye()
// // limitedHello()
// // limitedHello()
// // limitedHello()

// const limitedSum = limiterFn(sum);
// const output = limitedSum(1, 2);
// limitedSum(1, 2);
// limitedSum(1, 2);
// // limitedSum(1, 2);
// // console.log(output);


// const number2 = [12,12,3,14,21,124].map((num,index)=>{
//   return num * 2
// })

// console.log(number2);

