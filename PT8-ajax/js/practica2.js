// Práctica 2: GET de un producto y POST con sus datos (con async/await)

const inputId = document.getElementById("idProducto");
const getId = document.getElementById("getId");
const getTitulo = document.getElementById("getTitulo");
const getPrecio = document.getElementById("getPrecio");
const postTitulo = document.getElementById("postTitulo");
const estado = document.getElementById("status");

async function buscarProducto() {
  // Borramos los resultados de la búsqueda anterior
  getId.textContent = "";
  getTitulo.textContent = "";
  getPrecio.textContent = "";
  postTitulo.textContent = "";
  estado.textContent = "";

  const id = inputId.value.trim();
  if (id === "") {
    estado.textContent = "Escribe un ID";
    return;
  }

  try {
    // 1. GET: pedimos el producto
    // encodeURIComponent evita problemas con espacios o símbolos en la URL
    const respuestaGet = await fetch("https://dummyjson.com/products/" + encodeURIComponent(id));

    // Si no existe mostramos el código de error (404) y no seguimos
    if (!respuestaGet.ok) {
      estado.textContent = respuestaGet.status;
      return;
    }

    const producto = await respuestaGet.json();
    getId.textContent = producto.id;
    getTitulo.textContent = producto.title;
    getPrecio.textContent = producto.price + " $";

    // 2. POST: enviamos el id, el título y el precio
    const respuestaPost = await fetch("https://httpbin.org/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: producto.id,
        title: producto.title,
        price: producto.price
      })
    });

    if (!respuestaPost.ok) {
      estado.textContent = respuestaPost.status;
      return;
    }

    // httpbin devuelve lo que hemos enviado dentro de la propiedad json
    const datosPost = await respuestaPost.json();
    postTitulo.textContent = datosPost.json.title;

    // 3. STATUS: todo ha ido bien, será 200
    estado.textContent = respuestaPost.status;
  } catch (e) {
    // Aquí llega si no hay conexión o el servidor no responde
    console.error(e);
    estado.textContent = "Error de conexión";
  }
}

document.getElementById("btnBuscar").addEventListener("click", buscarProducto);
