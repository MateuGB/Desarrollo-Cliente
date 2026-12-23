const video = document.getElementById("video");
const duracion = document.getElementById("duracion");

video.addEventListener("click", function () {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

video.addEventListener("contextmenu", function (evento) {
  evento.preventDefault();

  const total = Math.floor(video.duration);
  const minutos = Math.floor(total / 60);
  const segundos = total % 60;

  duracion.textContent = "Duración: " + minutos + ":" + String(segundos).padStart(2, "0");
});
