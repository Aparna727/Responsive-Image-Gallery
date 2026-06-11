const buttons = document.querySelectorAll(".filter-btn");
const images = document.querySelectorAll(".image");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        images.forEach(image => {

            if (filter === "all" || image.classList.contains(filter)) {
                image.classList.remove("hide");
            } else {
                image.classList.add("hide");
            }

        });

    });

});

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const close = document.getElementById("close");

document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {

        popup.style.display = "flex";
        popupImg.src = img.src;

    });

});

close.addEventListener("click", () => {

    popup.style.display = "none";

});

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.style.display = "none";

    }

});