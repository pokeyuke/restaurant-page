console.log("home.js loaded");

function initHome() {
  console.log("initHome() called");

  // rest of your code
}


import restaurantImage from './restaurant.jpeg';

function initHome() {
  const content = document.getElementById("content");

  const navigation = document.createElement("nav");
  navigation.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias suscipit obcaecati, explicabo reprehenderit, eligendi eveniet non, quisquam illo neque repellat maiores molestiae libero eos natus porro assumenda sit omnis veniam!";

  const paraUs = document.createElement("p");
  paraUs.textContent = "About us";

  const paraInfo = document.createElement("p");
  paraInfo.textContent = "Try the chef's specialty";

  const img = document.createElement("img");
  img.src = restaurantImage;  // bundled image path
  img.alt = "A person enjoying a delicious meal";

  content.appendChild(navigation);
  content.appendChild(paraUs);
  content.appendChild(paraInfo);
  content.appendChild(img);
}

export default initHome;
