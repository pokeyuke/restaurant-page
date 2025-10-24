import initHome from './home.js';
import loadContact from './contact.js'
import loadMenu from './menu.js'
import './style.css'

function clearContent() {
  const content = document.getElementById('content');
  content.textContent = ''; // clears old tab content
}


window.addEventListener('DOMContentLoaded', () => {
   document.getElementById('homeBtn').addEventListener('click', () => {
    clearContent();
    initHome();
  });

  document.getElementById('menuBtn').addEventListener('click', () => {
    clearContent();
    loadMenu();
  });

  document.getElementById('contactBtn').addEventListener('click', () => {
    clearContent();
    loadContact();
  });

  // Load Home by default
  initHome();
});


