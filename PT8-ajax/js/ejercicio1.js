// Ejercicio 1: pedir datos con fetch y mostrarlos en la consola

fetch("https://reqres.in/api/users?page=1")
  // Convertimos la respuesta (texto JSON) en un objeto
  .then(function (response) {
    return response.json();
  })
  // Cuando ya tenemos el objeto, lo mostramos
  .then(function (datos) {
    console.log(datos);
  });
