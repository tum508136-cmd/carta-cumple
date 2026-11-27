
const pages = document.querySelectorAll(".page");

const previous = document.getElementById("previous");
const next = document.getElementById("next");

const pageNumber = document.getElementById("page-number");

const openButton = document.querySelector(".open-book");

let currentPage = 0;

function showPage(index, direction = "next") {

    pages[currentPage].classList.remove("active");

    currentPage = index;

    pages[currentPage].classList.remove("turn-next", "turn-prev");
    pages[currentPage].classList.add("active");

    pages[currentPage].classList.add(
        direction === "next" ? "turn-next" : "turn-prev"
    );

    pageNumber.textContent =
        `${currentPage + 1} / ${pages.length}`;

    previous.disabled = currentPage === 0;
    next.disabled = currentPage === pages.length - 1;
}

next.addEventListener("click", () => {

    if (currentPage < pages.length - 1) {
        showPage(currentPage + 1, "next");
    }

});

previous.addEventListener("click", () => {

    if (currentPage > 0) {
        showPage(currentPage - 1, "prev");
    }

});

openButton.addEventListener("click", () => {
    showPage(1, "next");
});

showPage(0);

const audio = document.getElementById('musica');

    function iniciarMusica() {
        audio.play().catch(error => {
        console.log("El navegador impidió la reproducción:", error);
        });
    }

    // { once: true } hace que el evento se ejecute solo en el primer clic
    document.addEventListener('click', iniciarMusica, { once: true });
