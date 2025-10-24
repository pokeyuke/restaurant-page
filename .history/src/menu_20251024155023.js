export default function loadMenu(){

    const content = document.getElementById("content")

    const menuDiv = document.createElement("div")

    const heading = document.createElement("h2")

    heading.textContent ="Take a look at our menu!"

    const list = document.createElement("ul")
    const items = ["grilled cheese", "tortillas", "club sandwich", "PB & jam sandwic"]
    items.forEach(item => {
        const li = document.createElement("li")
        li.textContent = item
        list.appendChild(li     )
    })

    menuDiv.appendChild(heading)
    menuDiv.appendChild(list)
    content.appendChild(menuDiv)

}