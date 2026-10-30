// create element ke bare padhenge 

// ie., create element
// append element mean aage ja kr judna

// document.querySelector() element ko select krne me kaam aate h

// documnet.createElement()

const h1 = document.createElement("h1"); // ye h1 element create kr dega

console.log(h1)
btn.addEventListener("click", function () {
    h1.innerHTML="Hello from js"; // ye h1 element ke andar text dal dega
    // const h1 = document.createElement("h1");
    // h1.textContent = "Hello, World!";  
    console.log(h1) 
}   )

// append element ke ab 
var h2 = document.createElement("h2");
h2.innerHTML= "append element ke bare me padhenge"
var section= document.querySelector("section");
section.appendChild(h2); // ye h1 element ko section ke andar append kr dega
console.log(section)

