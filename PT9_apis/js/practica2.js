const camara = document.getElementById("camara");
const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const mensaje = document.getElementById("mensaje");
const descarga = document.getElementById("descarga");

let grabador;
let trozos = [];
let flujo;

iniciar.addEventListener("click", function () {
  navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    .then(function (stream) {
      flujo = stream;
      camara.srcObject = stream;

      trozos = [];
      grabador = new MediaRecorder(stream);

      grabador.addEventListener("dataavailable", function (evento) {
        trozos.push(evento.data);
      });

      grabador.addEventListener("stop", function () {
        const archivo = new Blob(trozos, { type: "video/webm" });
        descarga.href = URL.createObjectURL(archivo);
        descarga.download = "grabacion.webm";
        descarga.hidden = false;
        mensaje.textContent = "Grabación terminada";
      });

      grabador.start();
      mensaje.textContent = "Grabando...";
      descarga.hidden = true;
      iniciar.disabled = true;
      detener.disabled = false;
    })
    .catch(function (error) {
      mensaje.textContent = "No se puede acceder a la cámara: " + error.message;
    });
});

detener.addEventListener("click", function () {
  grabador.stop();

  flujo.getTracks().forEach(function (pista) {
    pista.stop();
  });
  camara.srcObject = null;

  iniciar.disabled = false;
  detener.disabled = true;
});
