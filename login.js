const boton = document.getElementById("loginButton");

boton.addEventListener("click", function() {
    const usuario = document.getElementById("usernameInput").value;
    const contaseña = document.getElementById("passwordInput").value;

    if (usuario.trim() !== "" && contaseña.trim() !== "") {
        console.log("Validando credenciales...");
        window.location.href = "dashboard.html";
    } else {
        alert("Por favor, llena todos los campos");
    }
});
