// const para = document.querySelector("p");
// const character =
//   "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
// const text = para.innerText;

// para.addEventListener("mouseenter", () => {
//   console.log("javascript has been started");

//   setInterval(() => {
//     const str = text.split("").map((char, index) => {

//       return character.split("")[Math.floor(Math.random() * character.length)];
//     });

//   }, 100);
// });
//  console.log(str);

//  correct code
// ******************
// const para = document.querySelector("p");

// const character = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// const text = para.innerText;
// let iteration = 0;

// para.addEventListener("mouseenter", () => {
//   console.log("JavaScript has been started");

//   setInterval(() => {
//     const str = text
//       .split("")
//       .map((char, index) => {
//         return character.split("")[
//           Math.floor(Math.random() * character.length)
//         ];
//       })
//       .join("");

//     para.innerText = str;
//     iteration += 0.5;
//   }, 30);
// });

// ********************8
// new code :-

function randomText() {
  const str = text
    .split("")
    .map((char, index) => {
      if (index < iteration) {
        return char;
      }
      return character.split("")[Math.floor(Math.random() * character.length)];
    })
    .join("");
  para.innerText = str;
  iteration += 1 / 3;
}
setInterval(randomText, 30);
