const cardList = document.querySelector(".card-list");
const btnLike = document.querySelector(".like");
const btnDisLike = document.querySelector(".dislike");

const cards = [
    {
        img: "./assets/images/img-user-1.jpg",
        name: "Jungkook",
        age: 27,
        bio: "Handsome, rich and famous",
    },
    {
        img: "./assets/images/img-user-2.jpg",
        name: "V",
        age: 29,
        bio: "Handsome, rich and famous",
    },
    {
        img: "./assets/images/img-user-3.jpg",
        name: "Cha Eun-woo",
        age: 29,
        bio: "Handsome, rich and famous",
    },
    {
        img: "./assets/images/img-user-4.jpeg",
        name: "Go Yoon-jung",
        age: 29,
        bio: "Beauty and famous",
    },
    {
        img: "./assets/images/img-user-5.jpg",
        name: "Karina",
        age: 25,
        bio: "Actress and model",
    },
    {
        img: "./assets/images/img-user-6.webp",
        name: "Jang Won-young",
        age: 24,
        bio: "Singer, model and mc",
    },
];

function renderCards() {
    cardList.innerHTML = "";

    cards.forEach((card, index) => {
        const cardEl = document.createElement("div");
        cardEl.className = "card-item";
        cardEl.dataset.index = index;

        const img = document.createElement("img");
        img.src = card.img;
        img.alt = card.name;
        img.draggable = false;

        const info = document.createElement("div");
        info.className = "info";

        const nameAge = document.createElement("div");
        nameAge.className = "name-age";
        nameAge.textContent = `${card.name}, ${card.age}`;

        const bio = document.createElement("div");
        bio.className = "bio";
        bio.textContent = card.bio;

        info.append(nameAge, bio);
        cardEl.append(img, info);

        // Để item sau cùng có z-index cao nhất
        cardEl.style.zIndex = String(1 + index);

        cardList.appendChild(cardEl);
    });
}

renderCards();

const topCard = () => cardList.lastElementChild;

function bindTopCardEvents() {
    const el = topCard();
    if (!el) return;
    el.addEventListener("mousedown", handleMouseDown);
    el.addEventListener("touchstart", handleMouseDown);
}

bindTopCardEvents();

let isDragging = false;

const coord = {
    x: 0,
    y: 0,
};

function setDragPosition(x, y, instant = true) {
    const el = topCard();
    if (!el) return;
    Object.assign(el.style, {
        transition: instant ? "none" : ".5s",
        transformOrigin: "bottom",
        rotate: `${x * 0.2}deg`,
    });
}

function getEvent(e) {
    return e.touches?.length ? e.touches[0] : e;
}

function resetButtons() {
    btnLike.style.background = "#fff";
    btnDisLike.style.background = "#fff";
}

function resetBorderColor() {
    const el = topCard();
    if (el) el.style.borderColor = "#fff";
}

function updateButtons(distanceX) {
    if (distanceX > 0) {
        btnLike.style.background = "rgb(109, 251, 161)";
        btnDisLike.style.background = "#fff";
    } else if (distanceX < 0) {
        btnDisLike.style.background = "rgb(247, 105, 105)";
        btnLike.style.background = "#fff";
    } else {
        resetButtons();
    }
}

function updateBorderColor(distanceX) {
    const el = topCard();
    if (!el) return;
    el.style.borderColor =
        distanceX > 0
            ? "rgb(109, 251, 161)"
            : distanceX < 0
            ? "rgb(247, 105, 105)"
            : "#fff";
}

function handleMouseDown(e) {
    const event = getEvent(e);

    isDragging = true;

    coord.x = event.clientX;
    coord.y = event.clientY;

    lastTouch.x = coord.x;
    lastTouch.y = coord.y;
}

function handleMouseUp() {
    if (!isDragging) return;

    setDragPosition(0, 0, false);
    isDragging = false;

    const distanceX = lastTouch.x - coord.x;
    const el = topCard();
    if (!el) return;

    if (distanceX > 100) {
        el.style.opacity = 0;
        el.style.transform = "rotate(90deg)";
        el.style.borderColor = "red";
        el.ontransitionend = () => {
            el.remove();
            bindTopCardEvents();
        };
    } else if (distanceX < -100) {
        el.style.opacity = 0;
        el.style.transform = "rotate(-90deg)";
        el.ontransitionend = () => {
            el.remove();
            bindTopCardEvents();
        };
    }

    resetButtons();
    resetBorderColor();

    coord.x = 0;
    coord.y = 0;
    lastTouch.x = 0;
    lastTouch.y = 0;
}

const lastTouch = {
    x: 0,
    y: 0,
};

function handleMouseMove(e) {
    if (isDragging) {
        const event = getEvent(e);
        lastTouch.x = event.clientX;
        lastTouch.y = event.clientY;

        const distanceX = event.clientX - coord.x;
        const distanceY = event.clientY - coord.y;

        updateButtons(distanceX);
        updateBorderColor(distanceX);

        setDragPosition(distanceX, distanceY);
    }
}

document.addEventListener("mouseup", handleMouseUp);
document.addEventListener("touchend", handleMouseUp);

document.addEventListener("mousemove", handleMouseMove);
document.addEventListener("touchmove", handleMouseMove);
