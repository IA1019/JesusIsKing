const sliderTrack = document.querySelector('.slider-track');

let position = 0;
const slideWidth = 120; 
const totalSlides = document.querySelectorAll('.slide').length;

function moveSlider() {
  position -= slideWidth;
  
  if (Math.abs(position) >= slideWidth * totalSlides) {
    position = 0; 
  }

  anime({
    targets: sliderTrack,
    translateX: position,
    duration: 1000,
    easing: 'easeInOutQuad'
  });
}


setInterval(moveSlider, 2000);