const resultado = document.getElementById("resultado");

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(ubicacionOk, ubicacionError);
} else {
  resultado.textContent = "Tu navegador no permite la geolocalización";
}

function ubicacionOk(posicion) {
  const latitud = posicion.coords.latitude;
  let zona;

  if (latitud > 1) {
    document.body.style.backgroundColor = "blue";
    zona = "Norte";
  } else if (latitud < -1) {
    document.body.style.backgroundColor = "green";
    zona = "Sur";
  } else {
    document.body.style.backgroundColor = "yellow";
    zona = "Ecuador";
  }

  resultado.textContent = "Latitud: " + latitud.toFixed(4) + " → " + zona;
}

function ubicacionError(error) {
  resultado.textContent = "No se ha podido obtener la ubicación: " + error.message;
}
