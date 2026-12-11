// Ejercicio 4: enviar datos con POST

const persona = { name: "Mateu", job: "Desarrollador web" };

fetch("https://reqres.in/api/users", {
  method: "POST",
  // Avisamos al servidor de que le enviamos JSON
  headers: { "Content-Type": "application/json" },
  // El body tiene que ser texto, por eso usamos JSON.stringify
  body: JSON.stringify(persona)
})
  .then(function (response) {
    return response.json();
  })
  .then(function (datos) {
    console.log(datos);
  })
  .catch(function (e) {
    console.error("Error al enviar los datos", e);
  });
