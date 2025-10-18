//Variable globales
let tablaCarrito = document.querySelector(".cart-table tbody");
let resumenSubTotal = document.querySelector(".res-sub-total");
let resumenDescuento = document.querySelector(".promo");
let resumenTotal = document.querySelector(".total");
let destino = document.querySelector(".destino");
let resumenDomicilio = document.querySelector(".valor-domi");
let btnResumen = document.querySelector(".btn-resumen");
let btnPagar = document.querySelector(".btn-pagar");


//agregar evento al navegador
document.addEventListener("DOMContentLoaded", ()=>{
    cargarProductos();
});


//funcion cargar productos del local storage al detalle del carrito
function cargarProductos() {
 let todosProductos = [];    
 let productosPrevios = JSON.parse(localStorage.getItem("pro-carrito"));
    if(productosPrevios !== null) {
        todosProductos = Object.values(productosPrevios);
}

//Limpiar tabla
tablaCarrito.innerHTML = "";

//Comprobar si hay productos en localstorage
if(todosProductos.length != 0){
    todosProductos.forEach((producto, i) => {
        //agregar producto(producto)
        
        //Cargar tabla
        let fila = document.createElement("tr");
        fila.innerHTML = `
        <td class="d-flex justify-content-evenly align-items-center"> 
            <span onclick="borrarProducto(${i})" class="btn btn-danger">X</span>
            <img src= "${producto.imagen}" width="70px">
            ${producto.nombre}
        </td>
        <td> 
        $<span>${producto.precio}</span>
        </td>
        <td> 
        <div class="quantity quantity-wrap">
            <div class="decrement" onclick="actualizarCantidad(${i}, -1)"> <i class= "fa-solid fa-minus"></i> </div>
            <input class="number" type= "text" name"quantity" value="${producto.cantidad || 1}" maxlength="2" size="1" readonly>
            <div class="increment" onclick="actualizarCantidad(${i}, 1)"> <i class="fa-solid fa-plus"></i> </div>
        </div>
        </td>
        <td> $${(producto.precio * producto.cantidad).toFixed(3)}</td>
        `;
        tablaCarrito.appendChild(fila);
    });
  }else{
    let fila = document.createElement("tr");
        fila.innerHTML = `
            <td colspan="4">
                <p class="text-center fs-3">No hay productos en el carrito</p>
            </td>
        `;
    tablaCarrito.appendChild(fila);
  }
  //ejecutar el resumen de compra
  resumenCompra();
}

//Función para actualizar cantidades de producto
function actualizarCantidad(pos, cambio){
     let todosProductos = [];    
     let productosPrevios = JSON.parse(localStorage.getItem("pro-carrito"));
     if(productosPrevios !== null) {
        todosProductos = Object.values(productosPrevios);
    }

    if(todosProductos[pos]){
        //Actualizar cantidad
        todosProductos[pos].cantidad = (todosProductos[pos].cantidad || 1) + cambio;

        //asegurarse de que la cantidad no sea menor a 1
        if(todosProductos[pos].cantidad < 1){
            todosProductos[pos].cantidad = 1;
        }

        //Calcular subtotal
        let subtotal = todosProductos[pos].precio * todosProductos[pos].cantidad;

    }
    //Actualizar en localstorage
    localStorage.setItem("pro-carrito", JSON.stringify(todosProductos));

    //Recargar la tabla
    cargarProductos();
}

//Función para borrar productos de detalle del carrito

function borrarProducto(pos){
    let todosProductos = [];    
    let productosPrevios = JSON.parse(localStorage.getItem("pro-carrito"));
    if(productosPrevios !== null) {
        todosProductos = Object.values(productosPrevios);
    }

    //Eliminando producto
    todosProductos.splice(pos, 1);

    //Actualizar localstorage
    localStorage.setItem("pro-carrito", JSON.stringify(todosProductos));

    //Recargar la tabla
    cargarProductos();
}

//Función para el resumen de la compra
function resumenCompra(){
    let todosProductos = JSON.parse(localStorage.getItem("pro-carrito")) || [];
    let subtotal = 0; //acumular el subtotal de los productos

    //Recorrer cada producto y acumulamos en el subtotal
    todosProductos.forEach((producto)=>{
        subtotal += producto.precio * producto.cantidad;
    });

    //Calcular el valor del domicilio
    let domicilio = 0;
    switch (destino.value) {
        case "Medellin": default: domicilio; break;
        case "Bello": domicilio = 10.000; break;
        case "Copacabana": case "Caldas" : case "La Estrella": domicilio = 20.000; break;
        case "Envigado": case "Itagui" : case "Sabaneta" : domicilio = 15.000; break;
    }

    //Calcular el descuento del 10% si la compra es mayor a 100mil pesos
    let descuento = (subtotal > 100.000) ? subtotal * 0.1 : 0; //if ternario
   
    //Calcular el total a pagar de la compra
    let totalApagar = subtotal - descuento + domicilio;

    // ✅ Guardar datos para el checkout
localStorage.setItem("subtotal", subtotal);
localStorage.setItem("descuento", descuento);
localStorage.setItem("domicilio", domicilio);
localStorage.setItem("destino", destino.value);
localStorage.setItem("totalApagar", totalApagar);

console.log("✅ Datos guardados en localStorage:", {
  subtotal,
  descuento,
  domicilio,
  destino: destino.value,
  totalApagar
});

    /* console.log("valor domicilio: "+ domicilio); */
    /* console.log(subtotal.toFixed(3)); */
    //mostrar los cálculos de resumen de compra
    resumenSubTotal.textContent = subtotal.toFixed(3);
    resumenDescuento.textContent = descuento.toFixed(3);
    resumenTotal.textContent = totalApagar.toFixed(3);
    resumenDomicilio.textContent = domicilio.toFixed(3);
}

//Agregar evento change al destino para calcular el valor del domicilio
destino.addEventListener("change", ()=>{
    //actualice el resumen de la compra
    resumenCompra();
});

//Evento al botón ir a pagar para guardar el resumen de la compra en localStorage
btnResumen.addEventListener("click", ()=>{
    //extraer los prodcutos de local storage
    let productos = JSON.parse(localStorage.getItem("pro-carrito")) || [];
    let resumen = {
        //copiar todos los productos
        "productos" : productos, 
    }


    //Guardar el resumen de la compra en localStorage
    localStorage.setItem("pro-resumen", JSON.stringify(resumen));

    //redirigir al usuario a la página de pago
    location.href = "checkout.html";

    /* console.log(location.href); */
})






//OJO OJO AQUÍ EMPIEZA LA IA CON SUS IDEAS PARA VER SI FUNCIONA

// ======================
// BLOQUE 1: CHECKOUT PAGE LOGIC
// ======================
/* if (document.body.contains(document.getElementById('checkout-form'))) {
  // Cargar resumen de compra desde localStorage
  const resumenCompra = JSON.parse(localStorage.getItem('resumenCompra')) || [];
  const resumenContainer = document.getElementById('resumen-compra');
  const metodoPago = document.getElementById('metodo-pago');
  const subtotalEl = document.getElementById('subtotal');
  const descuentoEl = document.getElementById('descuento');
  const domicilioEl = document.getElementById('domicilio');
  const totalEl = document.getElementById('total');

  let subtotal = 0;
  let descuento = 0;
  let domicilio = 5000; // Ejemplo: costo fijo de envío
  let total = 0;

  // Mostrar los productos en el resumen
  if (resumenContainer) {
    resumenContainer.innerHTML = resumenCompra.map(item => `
      <div class="item-resumen">
        <p>${item.nombre} x${item.cantidad}</p>
        <p>$${(item.precio * item.cantidad).toLocaleString()}</p>
      </div>
    `).join('');
  }

  // Calcular totales
  resumenCompra.forEach(item => subtotal += item.precio * item.cantidad);
  total = subtotal - descuento + domicilio;

  // Mostrar valores iniciales
  subtotalEl.textContent = `$${subtotal.toLocaleString()}`;
  descuentoEl.textContent = `$${descuento.toLocaleString()}`;
  domicilioEl.textContent = `$${domicilio.toLocaleString()}`;
  totalEl.textContent = `$${total.toLocaleString()}`;

  // Si cambia el método de pago
  metodoPago.addEventListener('change', () => {
    let metodo = metodoPago.value;
    total = subtotal - descuento + domicilio;
    if (metodo === 'contraentrega') {
      total += subtotal * 0.05; // +5%
    }
    totalEl.textContent = `$${total.toLocaleString()}`;
  });

  // Botón pagar
  const form = document.getElementById('checkout-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const datosUsuario = {
      nombre: document.getElementById('nombre').value,
      apellido: document.getElementById('apellido').value,
      email: document.getElementById('email').value,
      celular: document.getElementById('celular').value,
      direccion: document.getElementById('direccion').value,
      metodoPago: metodoPago.value,
      total: total
    };

    // Guardar toda la info del pedido en localStorage
    const pedidoCompleto = {
      productos: resumenCompra,
      subtotal,
      descuento,
      domicilio,
      total,
      usuario: datosUsuario
    };

    localStorage.setItem('pedidoFinal', JSON.stringify(pedidoCompleto));

    // Redirigir a la página de agradecimiento
    window.location.href = 'thankyou.html';
  });
}

// ======================
// BLOQUE 2: THANK YOU PAGE LOGIC
// ======================
if (document.body.contains(document.getElementById('resumen-final'))) {
  const pedido = JSON.parse(localStorage.getItem('pedidoFinal'));

  if (pedido) {
    const resumenFinal = document.getElementById('resumen-final');
    resumenFinal.innerHTML = `
      <h2>¡Gracias por tu compra, ${pedido.usuario.nombre}!</h2>
      <p>Tu pedido ha sido recibido correctamente.</p>
      <h3>Resumen del pedido:</h3>
      ${pedido.productos.map(item => `
        <div class="item-final">
          <p>${item.nombre} x${item.cantidad}</p>
          <p>$${(item.precio * item.cantidad).toLocaleString()}</p>
        </div>
      `).join('')}
      <p><strong>Subtotal:</strong> $${pedido.subtotal.toLocaleString()}</p>
      <p><strong>Descuento:</strong> $${pedido.descuento.toLocaleString()}</p>
      <p><strong>Domicilio:</strong> $${pedido.domicilio.toLocaleString()}</p>
      <p><strong>Total:</strong> $${pedido.total.toLocaleString()}</p>
      <p><strong>Método de pago:</strong> ${pedido.usuario.metodoPago}</p>
      <p><strong>Dirección de entrega:</strong> ${pedido.usuario.direccion}</p>
    `;
  } else {
    document.getElementById('resumen-final').innerHTML = `
      <p>No hay información de pedido disponible.</p>
    `;
  }
} */