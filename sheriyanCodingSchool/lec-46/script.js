var arr = [
  { name: "John", age: 25, city: "New York" },
  { name: "Jane", age: 30, city: "Los Angeles" },
  { name: "Bob", age: 35, city: "Chicago" },
  { name: "Alice", age: 28, city: "Houston" },
  { name: "Charlie", age: 32, city: "Phoenix" },
];

console.log(arr);

var arr1 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log(arr1);
arr1.forEach(() => {
  console.log("hello dpk");
});

// calculate total age of the all user
sum = 0;
arr.forEach((elem) => {
  sum = sum + elem.age;
  console.log(sum);
});
var sum = 0;
arr1.forEach((val) => {
  sum += val;
});
arr1.forEach((val) => {
  console.log("hello dpk", val);
});

// val
sum = 0;
add = "";
arr3 = ["dpk", "sheriyan", "coding", "school", "javascript", "html", "css"];
arr3.forEach((val) => {
  console.log(val);
  sum += val;
  add = "" + val;
  console.log(sum,add);
});

// The forEach() method executes a provided function once for each element in an array. It is primarily used to perform operations or "side effects" (like logging data, saving to a database, or updating the DOM) instead of transforming the data into a new array

// • map() एक जूसर मशीन की तरह है: आप इसमें 3 सेब डालते हैं, यह उन्हें बदल देता है और आपको 3 गिलास सेब का जूस 🍹🍹🍹 (एक नई चीज़) देता है। आपके मूल सेब अब जूस बन चुके हैं और एक नए रूप में आपके पास हैं।


// • forEach() एक सिक्योरिटी गार्ड की तरह है: जो एक-एक करके तीनों सेबों को देखता है, शायद उन पर कोई स्टिकर लगाता है या उन्हें गिनता है। लेकिन आखिर में वह आपको कुछ वापस नहीं देता (undefined)।

