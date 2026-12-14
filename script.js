
const cards = document.querySelectorAll(".product");
const modal = document.getElementById("productModal");

const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const orderLink = document.getElementById("orderLink");

const closeButton = document.querySelector(".close-modal");

cards.forEach(card => {
    card.querySelector(".details-btn").addEventListener("click", () => {
        const name = card.dataset.name;
        const price = card.dataset.price;
        const description = card.dataset.description;

        modalName.textContent = name;
        modalPrice.textContent = price;
        modalDescription.textContent = description;

        const message = encodeURIComponent(
            `Hello S.mart! I want to order ${name}.`
        );

        orderLink.href = `https://wa.me/8801743786512?text=${message}`;

        modal.hidden = false;
    });
});

closeButton.addEventListener("click", () => {
    modal.hidden = true;
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.hidden = true;
    }
});

console.log("S.mart website ready!");

