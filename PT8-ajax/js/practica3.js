// Práctica 3: mapa meteorológico del día de la AEMET

const formulario = document.getElementById("formulario");
const error = document.getElementById("error");
const mapa = document.getElementById("mapa");

document.getElementById("btnCargar").addEventListener("click", function () {
  const clave = document.getElementById("apikey").value.trim();
  error.textContent = "";

  // Primera petición: la clave se envía por GET en el parámetro apikey
  fetch("https://opendata.aemet.es/opendata/api/mapasygraficos/analisis?apikey=" + encodeURIComponent(clave))
    .then(function (response) {
      return response.json();
    })
    .then(function (respuesta) {
      // Si la clave no es válida, no llega la propiedad datos
      if (!respuesta.datos) {
        throw new Error(respuesta.descripcion);
      }
      // Segunda petición: datos es la URL de la imagen.
      // Al ponerla en el src, el navegador la pide y la muestra.
      mapa.src = respuesta.datos;
    })
    .catch(function (e) {
      console.error(e);
      error.textContent = "Error al cargar el mapa. Revisa tu API Key.";
    });
});

// Cuando la imagen ya ha llegado, quitamos el formulario y la mostramos
mapa.addEventListener("load", function () {
  formulario.remove();
  mapa.hidden = false;
  // Si es más alta que ancha, la giramos para verla en horizontal
  if (mapa.naturalHeight > mapa.naturalWidth) {
    mapa.classList.add("girado");
  }
});

mapa.addEventListener("error", function () {
  error.textContent = "Error al cargar la imagen del mapa.";
});
