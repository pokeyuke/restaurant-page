import initHome from './home.js';


window.addEventListener('DOMContentLoaded', () => {
  initHome();
  console.log(document.querySelector("img").src);  //  log the image path 
});
