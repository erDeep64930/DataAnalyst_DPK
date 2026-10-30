const title = document.getElementById("title");

window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    title.style.transform =
        `translateY(${scrollPosition * 0.5}px)`;

    title.style.opacity = Math.max(
        0,
        1 - scrollPosition / 500
    );
});