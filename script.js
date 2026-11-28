// ================= SPLASH SCREEN =================

window.addEventListener("load", () => {
    const splash = document.getElementById("splash");
    if (splash) {
        setTimeout(() => {
            splash.classList.add("hide");
            setTimeout(() => {
                splash.style.display = "none";
            }, 700);
        }, 3000);
    }
});
