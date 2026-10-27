let head = document.querySelector('h1');
//   h1 ko sae karne ke liye koi bhi variable me save karna hoga.
// id =#
// class= .
// ab h1 ko change karne ke liye head.innerHTML = "Javascript Tutorial";  // ye h1 ko change kar dega.
h1.innerHTML = "Javascript Tutorial by sheriyans coding school";  // ye h1 ko change kar dega.
// ab iska css change krne ke liye head.style.color = "red";  // ye h1 ka color change kar dega.
h1.style.color = "red";  // ye h1 ka color change kar dega.
h1.style.backgroundColor = "yellow";  // ye h1 ka background color change kar dega.
// add event listener to h1
h1.addEventListener('click', function() {
    h1.style.color = "blue";
    h1.style.backgroundColor = "green";
});