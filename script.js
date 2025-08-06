// Animate text color on scroll and hover
document.addEventListener("DOMContentLoaded", function () {
    const h1 = document.querySelector("main h1");
    const h2 = document.querySelector("main h2");

    // Change color on scroll
    window.addEventListener("scroll", function () {
        let scrollY = window.scrollY;
        if (scrollY > 50) {
            h1.style.color = "#ffbaba";
            h2.style.color = "#ffd1d1";
        } else {
            h1.style.color = "white";
            h2.style.color = "white";
        }
    });

    // Hover effect on h1
    h1.addEventListener("mouseenter", () => {
        h1.style.transform = "scale(1.05)";
    });

    h1.addEventListener("mouseleave", () => {
        h1.style.transform = "scale(1)";
    });

    // Button or image animation on load (footer logos)
    const footerImgs = document.querySelectorAll("footer span img");
    footerImgs.forEach((img, index) => {
        img.style.opacity = 0;
        setTimeout(() => {
            img.style.transition = "opacity 1s ease";
            img.style.opacity = 1;
        }, 500 * index);
    });
});
