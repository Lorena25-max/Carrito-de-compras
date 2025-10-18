// thankyou.js
document.addEventListener("DOMContentLoaded", () => {
  console.log("thankyou.js cargado");
  const pedido = JSON.parse(localStorage.getItem("pedidoActual"));
  const resumenContainer = document.querySelector(".resumen-compra");

  if (!resumenContainer) {
    console.warn("thankyou.js: no se encontró .resumen-compra en esta página.");
    return;
  }

  if (!pedido) {
    resumenContainer.innerHTML = `
      <h3>No hay información del pedido.</h3>
      <p>Realiza una compra para ver el resumen aquí.</p>
      <a href="index.html" class="btn btn-warning mt-3">Volver al inicio</a>
    `;
    return;
  }

  // Generar número de orden simple
  const numeroOrden = new Date().getTime().toString().slice(-6);

  const productosHTML = pedido.productos.map(p => {
    const itemTotal = (p.precio || 0) * (p.cantidad || 1);
    return `<li>${p.nombre} x${p.cantidad || 1} — <strong>$${itemTotal.toFixed(2)}</strong></li>`;
  }).join("");

  resumenContainer.innerHTML = `
    <h5 class="mb-16"><span>${pedido.cliente.nombres}!</span> Muchas gracias por tu compra</h5>
    <p>Orden #${numeroOrden}</p>
    <p class="mb-32">Estamos preparando tu pedido, pronto nos comunicaremos contigo para realizar la entrega.</p>

    <div class="card my-5">
      <div class="card-header">Resumen de tu compra</div>
      <div class="row p-3">
        <div class="col-sm-6 mb-3 mb-sm-0">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Productos</h5>
              <ul>${productosHTML}</ul>
            </div>
          </div>
        </div>
        <div class="col-sm-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Datos de entrega</h5>
              <p><strong>Nombre:</strong> ${pedido.cliente.nombres} ${pedido.cliente.apellidos}</p>
              <p><strong>Dirección:</strong> ${pedido.cliente.direccion}</p>
              <p><strong>Celular:</strong> ${pedido.cliente.celular}</p>
              <p><strong>Email:</strong> ${pedido.cliente.email}</p>
              <p><strong>Método de pago:</strong> ${pedido.metodoPago}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <strong>Subtotal:</strong> $${pedido.subtotal} &nbsp; 
        <strong>Total:</strong> <span style="color:#c00;">$${pedido.total}</span> &nbsp;
        <small>Fecha: ${pedido.fecha}</small>
      </div>
    </div>

    <button type="button" class="btn-gracias cus-btn dark w-100 mb-32">¿Realizar otra compra?</button>
  `;

  const btn = document.querySelector(".btn-gracias");
  if (btn) btn.addEventListener("click", () => window.location.href = "index.html");
});