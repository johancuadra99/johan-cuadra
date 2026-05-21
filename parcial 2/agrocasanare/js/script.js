// MUESTRA EL AÑO ACTUAL
const anioActual = document.getElementById("anioActual");

anioActual.textContent = new Date().getFullYear();


// MENSAJE DE BIENVENIDAS
const mensajeBienvenida = document.getElementById("mensajeBienvenida");

// Ocultar el mensaje después de 5 segundos
setTimeout(() => {

    mensajeBienvenida.style.display = "none";

}, 5000);


// MENÚ HAMBURGUESAS
const btnMenu = document.getElementById("btnMenu");

const menu = document.getElementById("menu");

// Mostrar y ocultar menú
btnMenu.addEventListener("click", () => {

    menu.classList.toggle("activo");

});


// FORMULARIO DE COTIZADOR
const formulario = document.getElementById("formularioCotizador");

const resultado = document.getElementById("resultado");


// CAPTURA LOS DATOS DEL FORMULARIOS
formulario.addEventListener("submit", function (evento) {

    // Evitar recargar la página
    evento.preventDefault();

    // CAPTURAR DATOS
    const nombre = document.getElementById("nombre").value.trim();

    const producto = document.getElementById("producto");

    const nombreProducto =
        producto.options[producto.selectedIndex].text;

    const precio = Number(producto.value);

    const cantidad = Number(
        document.getElementById("cantidad").value
    );

    // VALIDACIONES
    if (nombre === "") {

        resultado.innerHTML = `
            <p>Por favor ingrese el nombre del cliente.</p>
        `;

        return;
    }

    if (cantidad <= 0 || isNaN(cantidad)) {

        resultado.innerHTML = `
            <p>La cantidad debe ser mayor a cero.</p>
        `;

        return;
    }

    // CÁLCULOS DE PRECIO
    const subtotal = precio * cantidad;

    const iva = subtotal * 0.19;

    const total = subtotal + iva;

    // FORMATEAR MONEDA COLOMBIANA
    const totalpedido = total.toLocaleString(
        "es-CO",
        {
            style: "currency",
            currency: "COP"
        }
    );

    // MOSTRAR RESULTADOS
    resultado.innerHTML = `
        <h3>Resumen del pedido</h3>

        <p><strong>Cliente:</strong> ${nombre}</p>

        <p><strong>Producto:</strong> ${nombreProducto}</p>

        <p><strong>Cantidad:</strong> ${cantidad}</p>

        <p><strong>Total con IVA:</strong> ${totalFormateado}</p>
    `;

});