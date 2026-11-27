
const form = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

const PASSWORD = "021125";

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (passwordInput.value === PASSWORD) {
        document.getElementById("login").style.display = "none";
        document.getElementById("scrapbook").style.display = "block";

        // Iniciar música al abrir el libro
        const musica = document.getElementById("musica");

        musica.volume = 0.4;
        musica.play().catch(error => {
            console.error("No se pudo reproducir la música:", error);
        });

    } else {
        message.textContent = "Contraseña incorrecta ♡";
        passwordInput.value = "";
    }
});
