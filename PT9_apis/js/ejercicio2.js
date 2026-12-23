const video = document.getElementById("video");
const velocidad = document.getElementById("velocidad");

velocidad.addEventListener("change", function () {
  video.playbackRate = Number(velocidad.value);
});
