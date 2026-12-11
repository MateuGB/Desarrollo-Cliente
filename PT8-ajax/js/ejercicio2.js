// Ejercicio 2: mostrar los usuarios en una lista

const lista = document.getElementById("lista");

fetch("https://reqres.in/api/users?page=1")
  .then(function (response) {
    return response.json();
  })
  .then(function (datos) {
    // Los usuarios están en el array "data". Creamos un li por cada uno
    datos.data.forEach(function (usuario) {
      const li = document.createElement("li");
      li.textContent = usuario.first_name + " - " + usuario.email;
      lista.appendChild(li);
    });
  });
