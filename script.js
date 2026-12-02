let prevButton = document.getElementById("prev");
let nextButton = document.getElementById("next");

let container = document.querySelector(".container");

let items = container.querySelectorAll(".list .item");
let indicators = container.querySelector(".indicators");
let dots = indicators.querySelectorAll("ul li");

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

function setSlider() {
    let itemOld = container.querySelector(".list .item.active");

    if (itemOld) {
        itemOld.classList.remove("active");
    }

    let dotsOld = indicators.querySelector("ul li.active");

    if (dotsOld) {
        dotsOld.classList.remove("active");
    }

    items[active].classList.add("active");
    dots[active].classList.add("active");
    indicators.querySelector(".number").innerHTML = String(active + 1).padStart( 2,"0",);
}

prevButton.onclick = function () {
    active--;
    if (active < firstPosition) {
        active = lastPosition;
    }

    setSlider();
};

nextButton.onclick = function () {
    active++;
    if (active > lastPosition) {
        active = firstPosition;
    }

    setSlider();
};
