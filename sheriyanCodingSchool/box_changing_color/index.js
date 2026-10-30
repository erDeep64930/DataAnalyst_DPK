var btn = document.querySelector('.btn');
var box = document.querySelector('.box');

btn.addEventListener('click', function() {
   console.log("btn got clicked")
   var c1= Math.floor(Math.random() * 256);
   console.log(c1)
   var c2=  Math.floor(Math.random() * 256);
   console.log(c2)
   var c3=  Math.floor(Math.random() * 256);
   console.log(c3)
    box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    box.innerHTML = `rgb(${c1},${c2},${c3})`;
    box.style.width = '200px';
    box.style.height = '200px';
    console.log(c1,c2,c3)
});