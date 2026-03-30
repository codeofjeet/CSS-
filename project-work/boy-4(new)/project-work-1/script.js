const slider = document.getElementById('slider');
const images = slider.querySelectorAll('img');
let index = 0;
let s = 0

function showNextImage() {
  index++;
  s = s + 700;
  if (index >= images.length) {
    index = 0;
    s = 0;
  }

  slider.style.transform = `translateX(-${s}px)`;

  setTimeout(showNextImage, 3000); 
}

setTimeout(showNextImage, 3000);



const boxes = document.querySelectorAll('.box');
let current = 0;

function showNextBox() {
  boxes.forEach((box, index) => {
    box.classList.remove('show');
  });

  boxes[current].classList.add('show');

  current = (current + 1) % boxes.length;
}

showNextBox(); 
setInterval(showNextBox, 3000); 