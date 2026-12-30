// // application programming interface

// // GET
// // POST
// // PUT / PATCH
// // DELETE

// // async
// // fetch("https://dummyjson.com/users/1");
// // pending, success, rejected
// // .then((res) => res.json())
// // .then((user) => {
// //   console.log(user.email);
// // });

// // for(let i=0;i<100000000000;i++){}

// // console.log("qweoiqwjeo")

// const p = new Promise((resolve, reject) => {
//   if (Math.random() > 0.5) {
//     resolve("success");
//   } else {
//     reject("error message");
//   }
// });

// const foo = async () => {
//   try {
//     const value = await p;
//     console.log(value);
//   } catch (err) {
//     console.log(err);
//   } finally {
//     console.log("finally");
//   }
// };

// // foo();

// const fetchUserById = async () => {
//   try {
//     const response = await fetch("https://dummyjson.com/users/1");
//     const user = await response.json();
//     console.log(user);
//   } catch (err) {
//     console.log("err", err);
//   }
// };

// const updateUserById = async () => {
//   const response = await fetch("https://dummyjson.com/users/2", {
//     method: "PUT" /* or PATCH */,
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       lastName: "Owais",
//     }),
//   });
//   const updatedUser = await response.json();
// };

// // fetchUserById();



// // axios

