import mapImage from './map.jpg';


export default function loadContact(){



    const content = document.getElementById("content")

    const infoDiv = document.createElement("div")

    const address = document.createElement("p")
    address.textContent = "You can find us at Saint Paul streed 3rd, Iowa"

    const phone = document.createElement('p');
    phone.textContent = '📞 (555) 123-4567';

    const mail = document.createElement("p")
    mail.textContent = "OurVeryGoodRestaurand@food.com"

    const mapImg = document.createElement("img")
    mapImg.src = mapImage
    mapImg.alt = "a generic map"
    mapImg.classList.add("map-img")
    
    content.appendChild(address)
    content.appendChild(mapImg)
    content.appendChild(phone)
    content.appendChild(mail)






}