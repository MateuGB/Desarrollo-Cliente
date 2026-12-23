const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
  if (!("Notification" in window)) {
    mensaje.textContent = "Tu navegador no permite notificaciones";
    return;
  }

  Notification.requestPermission().then(function (permiso) {
    if (permiso === "granted") {
      new Notification("¡Hola!", {
        body: "Esta es una notificación del ejercicio 3",
        icon: "../img/icono.png"
      });
      mensaje.textContent = "Notificación enviada";
    } else {
      mensaje.textContent = "No has dado permiso para mostrar notificaciones";
    }
  });
});
