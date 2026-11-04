var box = document.getElementById("box").addEventListener('click',()=>{
    console.log('box clicked');
})
console.log(box , "box id has been targeted");
var box = document.getElementById("box");

// mouseLeave event listener
box.addEventListener('mouseleave',()=>{
    console.log('left');
})

// mouseenter event listener
box.addEventListener('mouseenter',()=>{
    console.log('entry');
})


// now we want to check each and every event of the mouse 

var main = document.querySelector('.main');
main.addEventListener('mousemove',(dets)=>{
    console.log('mouse moved',dets);
    console.log('x axis k value:',dets.x , 'y-axis ka value:',dets.y);
})

// dets is the event object which contains all the information about the event that occurred. In this case, it will provide details about the mouse movement, such as the coordinates of the mouse pointer, the target element, and other relevant properties.

var cursor = document.getElementById('cursor');
main.addEventListener('mousemove',(dets)=>{
    cursor.style.left = dets.x + 'px';
    cursor.style.top = dets.y + 'px';
})

// how to check which keyword have pressed by the user
document.body.addEventListener('keydown',(dets)=>{
    console.log('key pressed',dets.key);
    console.log('key code',dets.code);
})

// dets.key will give the actual character of the key pressed, while dets.code will give the physical key on the keyboard that was pressed, regardless of the character it produces. For example, pressing the 'A' key will give 'a' for dets.key and 'KeyA' for dets.code.

// piono 
var audio = new Audio('piano.mp3');
document.body.addEventListener('keydown',(dets)=>{
    if(dets.key == 'a'){
        audio.play();
    }
});