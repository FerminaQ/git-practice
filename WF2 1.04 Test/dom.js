const $h2 = document.querySelector("h2");
const $list = document.querySelector("ul");

$h2.textContent = "Ken's To Do List";

function addItem(text) {
    const $item = document.createElement("li");
    $item.textContent = text;
    $list.append($item);
}

function removeItem(index) {
    const $items = $list.getElementsByTagName("li");

    if ($items[index]) {
        $items[index].remove();
    }
}
function strikeItem(index) {
    const $items = $list.getElementsByTagName("li");

    if ($items[index]) {
        $items[index].setAttribute("class", "strike");
    }
    
}

addItem("Eat");

