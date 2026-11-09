const $h2 = document.querySelector("h2");
$h2.textContent = "Ken's To Do List";
function addItem(text) {
    let $item = document.createElement("li");
    $item.textContent = text;
    $list.append($item);
    addItem("Eat");
}
let $items = $list.getElementsByTagName("li");
function removeItem(index) {
    $items[index].remove();
}
