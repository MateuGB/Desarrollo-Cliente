// Ejercicio 3: igual que el 2, pero controlando los errores

const lista = document.getElementById("lista");
const error = document.getElementById("error");

function cargarUsuarios(url) {
  // Limpiamos lo que hubiera de antes
  lista.textContent = "";
  error.textContent = "";

  fetch(url)
    .then(function (response) {
      // fetch no falla solo con un 404: hay que mirar response.ok
      if (!response.ok) {
        throw new Error("Estado " + response.status);
      }
      return response.json();
    })
    .then(function (datos) {
      datos.data.forEach(function (usuario) {
        const li = document.createElement("li");
        li.textContent = usuario.first_name + " - " + usuario.email;
        lista.appendChild(li);
      });
    })
    // Aquí llega cualquier error de los pasos anteriores
    .catch(function (e) {
      console.error(e);
      error.textContent = "Error al cargar los datos";
    });
}

document.getElementById("btnBien").addEventListener("click", function () {
  cargarUsuarios("https://reqres.in/api/users?page=1");
});

// Esta URL no existe, para comprobar que sale el error
document.getElementById("btnMal").addEventListener("click", function () {
  cargarUsuarios("https://reqres.in/api/noexiste/usuarios");
});

// Al abrir la página se cargan los usuarios
cargarUsuarios("https://reqres.in/api/users?page=1");
