let carrito = [];

// AGREGAR PRODUCTO
function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  actualizarContador();
}

// CONTADOR
function actualizarContador() {
  document.getElementById("contador").textContent = carrito.length;
}

// MOSTRAR CARRITO
function mostrarCarrito() {
  let lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  carrito.forEach((producto, index) => {
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <span>${producto.nombre} - $${producto.precio}</span>
      <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${index})">X</button>
    `;

    lista.appendChild(li);
  });

  document.getElementById("total").textContent =
    "Total: $" + calcularTotal();

  document.getElementById("carrito").style.display = "block";
}

// ELIMINAR PRODUCTO (PRO 🔥)
function eliminarProducto(index) {
  carrito.splice(index, 1);
  actualizarContador();
  mostrarCarrito();
}

// TOTAL
function calcularTotal() {
  let total = 0;

  carrito.forEach(p => {
    total += p.precio;
  });

  let cuponInput = document.getElementById("cupon");
  let cupon = cuponInput ? cuponInput.value : "";

  if (cupon === "DESCUENTO10") {
    total *= 0.9;
  }

  return Math.round(total);
}

// FINALIZAR COMPRA
function finalizarCompra() {
  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;

  if (!nombre || !email) {
    alert("Completá tus datos");
    return;
  }

  let info = `
    Cliente: ${nombre} <br>
    Email: ${email} <br>
    Total pagado: $${calcularTotal()}
  `;

  document.getElementById("ticket-info").innerHTML = info;

  document.getElementById("ticket").style.display = "block";
  document.getElementById("carrito").style.display = "none";

  carrito = [];
  actualizarContador();
}