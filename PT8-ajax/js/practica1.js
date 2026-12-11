// Práctica 1: mostrar un usuario aleatorio

// Se ejecuta al cargar la página, así que al actualizar sale otro usuario
fetch("https://randomuser.me/api/")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Estado " + response.status);
    }
    return response.json();
  })
  .then(function (datos) {
    // results es un array: nuestro usuario es el primero
    const usuario = datos.results[0];
    const lugar = usuario.location;

    document.getElementById("foto").src = usuario.picture.large;
    document.getElementById("nombre").textContent = usuario.name.first + " " + usuario.name.last;

    const email = document.getElementById("email");
    email.textContent = usuario.email;
    email.href = "mailto:" + usuario.email;

    document.getElementById("direccion").textContent = lugar.street.number + " " + lugar.street.name;
    document.getElementById("estado").textContent = lugar.city + " (" + lugar.state.toUpperCase() + ")";

    // Ya tenemos todos los datos: mostramos la ficha
    document.getElementById("ficha").hidden = false;
  })
  .catch(function (e) {
    console.error(e);
    document.getElementById("error").textContent = "Error al cargar los datos";
  });
