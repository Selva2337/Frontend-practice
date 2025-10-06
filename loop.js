function create() {
    let element = document.createElement("li");
    let xe = document.getElementById("input");
    let ult = document.getElementById("ultest");
    element.innerHTML = xe.value + "<button onclick = 'deleteContent(event)'>Delete</button>"
    ult.append(element);
}

function deleteContent(event) {
    let eve = event.target;
    eve.parentNode.remove();
}