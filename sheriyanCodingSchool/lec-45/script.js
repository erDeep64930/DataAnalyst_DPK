// setTimeOut ke bare me padhenge

// sync
// async

// Javascript ek synchronous programming language h, iska matlab h ki ek time pe ek hi kaam hoga, aur dusra kaam tab hoga jab pehla kaam complete ho jayega.
// lekinisko asynchronous programming language me kaam karne ke liye setTimeout() function ka use hota h, jisse ki hum ek time ke baad koi kaam kar sakte h.

// setTimeout() function ke bare me padhenge

// delay ke liye use hota h 

setTimeout(()=>{

},1000) // ye 1000ms ke baad ye function run hoga  ie., ek sec 

// setInterval() function ke bare me padhenge

// koi particular time ke baad ye function run hoga, aur ye function baar baar run hoga jab tak ki hum ise stop na karein

// setTimeout() = delay
// setInterval() = baar baar run

// setInterval kv kv code ko infinte bana deti h isi se bachne k liye clearInterval() ka use karte h
var a = 0;
var int = setInterval(()=>{
a++;
console.log(a)
},100);

setTimeout(()=>{
clearInterval(int) // ye setInterval ko stop kar dega
},5000)

