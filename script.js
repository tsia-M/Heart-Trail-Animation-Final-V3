const mediaQuery = window.matchMedia("(max-width: 480px) and (orientation: portrait), (max-width: 1000px) and (orientation: landscape)");
const bodyElem = document.querySelector('body');

let isMouseDown = false;
let isTouchedDown = false;

// Touch Event Listeners

const handleTouchstart = event => {
  isTouchedDown = true;
  heartAnimationFunc(event);
};

const handleTouchmove = event => {
  if (isTouchedDown) {
    heartAnimationFunc(event);
  }
};

const handleTouchend = () => {
  isTouchedDown = false;
};

// Mouse Event Listeners

const handleMousedown = event => {
  isMouseDown = true;
  heartAnimationFunc(event);
};

const handleMousemove = event => {
  if (isMouseDown) {
    heartAnimationFunc(event);
  }
};

const handleMouseup = () => {
  isMouseDown = false;
};

const isMobile = mediaQuery.matches;

if (isMobile) {
  bodyElem.addEventListener('touchstart', handleTouchstart);
  bodyElem.addEventListener('touchmove', handleTouchmove);
  bodyElem.addEventListener('touchend', handleTouchend);
} else {
  bodyElem.addEventListener('mousedown', handleMousedown);
  bodyElem.addEventListener('mousemove', handleMousemove);
  bodyElem.addEventListener('mouseup', handleMouseup);
};

const heartAnimationFunc = event => {
  const heartElem = document.createElement('div');
  heartElem.className = 'heart-image';

  heartElem.style.backgroundImage = "url('https://cdn2.iconfinder.com/data/icons/free-1/128/Love__heart_like-512.png')";

  let x, y;

  if (event.type.startsWith('touch')) {
    const touch = event.touches[0] || event.touchesChanged[0];
    x = touch.clientX;
    y = touch.clientY;
  } else {
    x = event.clientX;
    y = event.clientY;
  }

  heartElem.style.top = `${y}px`;
  heartElem.style.left = `${x}px`;

  const size = mediaQuery.matches ? Math.floor(Math.random() * 61) + 'px': Math.floor(Math.random() * 101) + 'px'

  heartElem.style.width = size;
  heartElem.style.height = size;

  bodyElem.appendChild(heartElem);

  setTimeout(() => {
    heartElem.remove();
  }, 1200);
}

mediaQuery.addEventListener('change', () => {
  window.location.reload();
})
