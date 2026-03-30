const a1 = document.getElementById('a1');
const leftImg = document.getElementById('leftimg');
leftImg.style.transition = 'all 2s ease-in-out';

a1.addEventListener('mouseenter', () => {
    leftImg.style.filter = "grayscale(100%)"; 
});

a1.addEventListener('mouseleave', () => {
    leftImg.style.filter = "grayscale(0%)"; 
});


const a2 = document.getElementById('a2');
a2.addEventListener('mouseenter', () =>{
    leftImg.style.filter = 'blur(5px)';
});

a2.addEventListener('mouseleave', () =>{
    leftImg.style.filter = 'blur(0px)';
});


const a3 = document.getElementById('a3');
a3.addEventListener('mouseenter', () => {
    leftImg.style.opacity = 0.4; 
});

a3.addEventListener('mouseleave', () => {
    leftImg.style.opacity = 1; 
});


const a4 = document.getElementById('a4');
a4.addEventListener('mouseenter', () =>{
    leftImg.style.transform = 'scale(1.1)';
});

a4.addEventListener('mouseleave', () =>{
    leftImg.style.transform = 'scale(1.0)';
});


const a5 = document.getElementById('a5');
a5.addEventListener('mouseenter', () =>{
    leftImg.style.transform = 'rotate(5deg)';
});

a5.addEventListener('mouseleave', () =>{
    leftImg.style.transform = 'rotate(0deg)';
});


const a6 = document.getElementById('a6');
a6.addEventListener('mouseenter', () =>{
    leftImg.style.transform = 'translateY(-5px)';
});

a6.addEventListener('mouseleave', () =>{
    leftImg.style.transform = 'translateY(0px)';
});


const a7 = document.getElementById('a7');
a7.addEventListener('mouseenter', () =>{
    leftImg.style.filter = 'brightness(1.2)';
});

a7.addEventListener('mouseleave', () =>{
    leftImg.style.filter = 'brightness(1.0)';
});
