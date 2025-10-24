import initHome from './home.js';
import loadContact from ''./contact.js`
import loadMenu from './menu.js'

window.addEventListener('DOMContentLoaded', () => {
  initHome();
  console.log(document.querySelector("img").src);  //  log the image path 
});
