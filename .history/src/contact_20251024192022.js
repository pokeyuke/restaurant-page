import mapImage from './map.jpg';


export default function loadContact(){



    const content = document.getElementById("content")

    const infoDiv = document.createElement("div")

    const address = document.createElement("p")

    address.textContent = "You can find us at Saint Paul streed 3rd, Iowa"

    const mapImg = document.createElement("img")
    mapImg.src = mapImage
    
    content.append(address)




}