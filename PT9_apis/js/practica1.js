const cuenta = document.getElementById("cuenta");
const mensaje = document.getElementById("mensaje");

function timeout(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

if ("Notification" in window) {
  Notification.requestPermission();
}

let segundos = 5;
const intervalo = setInterval(function () {
  segundos--;
  cuenta.textContent = segundos;
  if (segundos === 0) {
    clearInterval(intervalo);
  }
}, 1000);

timeout(5000).then(function () {
  cuenta.textContent = 0;
  mostrarNotificacion();
});

function mostrarNotificacion() {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    mensaje.innerHTML = 'No hay permiso para notificaciones. <a href="video.html">Ver el nuevo vídeo</a>';
    return;
  }

  const notificacion = new Notification("¡Nuevo vídeo publicado!", {
    body: "Haz clic aquí para verlo",
    icon: "../img/icono.png"
  });

  notificacion.addEventListener("click", function () {
    window.open("video.html");
  });

  mensaje.textContent = "Notificación enviada: haz clic en ella para ver el vídeo";
}
