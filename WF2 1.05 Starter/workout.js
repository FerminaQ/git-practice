const $list = document.querySelector("#my-list");
const $span = document.querySelector("span");

let $items = $list.getElementsByTagName("li");
let num = $items.length;

for (const item of $items) {
    item.addEventListener("click", function() {
        strikeItem(Array.from($items).indexOf(item));
    });
}

update();

function update() {
    let $strikes = $list.querySelectorAll("li.strike");
    let remaining = num - $strikes.length;

    $span.textContent = `(${remaining} left!)`;

    if(num > 0 && remaining == 0) {
        setTimeout(alert, 500, "Way to go Ken!");
    }
}

function addItem(text) {
    let $item = document.createElement("li");
    $item.textContent = text;

    $list.addEventListener("click", function() {
        strikeItem(Array.from($items).indexOf($item));
    });
       
    $list.append($item);
    num += 1;
    update();
}

function removeItem(index) {
    if ($items[index]) {
        $items[index].remove();
        num -= 1;
        update();
    }
}

function strikeItem(index) {
    if ($items[index]) {
        $items[index].classList.toggle("strike");
        update();
    }
}