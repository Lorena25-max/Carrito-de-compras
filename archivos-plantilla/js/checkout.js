document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ checkout.js cargado correctamente");

  const carrito = JSON.parse(localStorage.getItem("pro-carrito")) || [];
  const productosContainer = document.querySelector(".productos");
  const subtotalEl = document.querySelector(".res-sub-total");
  const totalEl = document.querySelector(".total");
  const btnPagar = document.querySelector(".btn-pagar");

  // 🔹 Función para formatear valores en pesos colombianos (COP)
  function formatoCOP(valor) {
    if (isNaN(valor)) valor = 0;
    return `$${valor.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  }

  // Mostrar productos
  if (carrito.length === 0) {
    productosContainer.innerHTML = "<p>No hay productos en el carrito.</p>";
    subtotalEl.textContent = "$0.000";
    totalEl.textContent = "$0.000";
  } else {
    let subtotal = 0;
    productosContainer.innerHTML = "";
    carrito.forEach(item => {
      const itemTotal = (item.precio || 0) * (item.cantidad || 1);
      subtotal += itemTotal;
      productosContainer.innerHTML += `
        <div class="d-flex justify-content-between mb-2">
          <p>${item.nombre} x${item.cantidad || 1}</p>
          <p>${formatoCOP(itemTotal)}</p>
        </div>
      `;
    });
    subtotalEl.textContent = formatoCOP(subtotal);
    totalEl.textContent = formatoCOP(subtotal);
  }

  // 🔹 Cargar datos guardados del carrito (domicilio, ciudad, descuento)
  const domicilioEl = document.querySelector(".valor-domi");
  const destinoEl = document.querySelector(".destino");
  const promoEl = document.querySelector(".promo");

  const subtotalLS = parseFloat(localStorage.getItem("subtotal")) || 0;
  const descuentoLS = parseFloat(localStorage.getItem("descuento")) || 0;
  const domicilioLS = parseFloat(localStorage.getItem("domicilio")) || 0;
  const destinoLS = localStorage.getItem("destino") || "";
  const totalApagarLS = parseFloat(localStorage.getItem("totalApagar")) || 0;

  if (domicilioEl) domicilioEl.textContent = formatoCOP(domicilioLS);
  if (destinoEl) destinoEl.textContent = destinoLS;
  if (promoEl) promoEl.textContent = descuentoLS > 0 ? `-${formatoCOP(descuentoLS)}` : "$0.000";
  if (subtotalEl) subtotalEl.textContent = formatoCOP(subtotalLS);
  if (totalEl) totalEl.textContent = formatoCOP(totalApagarLS);

  console.log("✅ Datos cargados correctamente en checkout:", {
    destinoLS,
    domicilioLS,
    descuentoLS,
    subtotalLS,
    totalApagarLS
  });

  // 🔹 Función para recalcular según método de pago
  function recalcularTotal() {
    let total = totalApagarLS;
    if (document.getElementById("cod")?.checked) {
      total *= 1.05;
    } else if (document.getElementById("cp")?.checked) {
      total *= 1.03;
    }
    totalEl.textContent = formatoCOP(total);
  }

  // Escuchar radios
  const radios = document.querySelectorAll('input[name="radio"]');
  radios.forEach(r => r.addEventListener("change", recalcularTotal));

  // Botón pagar
  btnPagar.addEventListener("click", () => {
    const datosCliente = {
      nombres: document.getElementById("nombres-input")?.value?.trim() || "",
      apellidos: document.getElementById("apellidos-input")?.value?.trim() || "",
      email: document.getElementById("email-input")?.value?.trim() || "",
      celular: document.getElementById("celular-input")?.value?.trim() || "",
      direccion: document.getElementById("direccion-input")?.value?.trim() || "",
      notas: document.getElementById("additiona-note")?.value?.trim() || ""
    };

    if (!datosCliente.nombres || !datosCliente.apellidos || !datosCliente.email || !datosCliente.celular || !datosCliente.direccion) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    let metodoPago = "Transferencia";
    let total = totalApagarLS;
    if (document.getElementById("cod")?.checked) {
      metodoPago = "Contraentrega (+5%)";
      total *= 1.05;
    } else if (document.getElementById("cp")?.checked) {
      metodoPago = "PSE (+3%)";
      total *= 1.03;
    }

    const pedido = {
      cliente: datosCliente,
      productos: carrito,
      subtotal: subtotalLS.toFixed(3),
      descuento: descuentoLS.toFixed(3),
      domicilio: domicilioLS.toFixed(3),
      destino: destinoLS,
      total: total.toFixed(3),
      metodoPago,
      fecha: new Date().toLocaleString()
    };

    localStorage.setItem("pedidoActual", JSON.stringify(pedido));
    console.log("Pedido guardado:", pedido);
    window.location.href = "thankyou.html";
  });
});