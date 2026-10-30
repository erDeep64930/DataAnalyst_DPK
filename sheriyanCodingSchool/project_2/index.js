let arr =[{team: "Team A", score: 10}, {team: "Team B", score: 20}, {team: "Team C", score: 15}];
let btn = document.querySelector(".btn");
let h1 = document.querySelector("h1");
btn.addEventListener("click", function() {
    console.log("btn got clicked")
h1.innerHTML = arr.map(item => `${item.team}: ${item.score}`).join("<br>")
})