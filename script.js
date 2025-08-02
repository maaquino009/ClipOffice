// Clase para Clientes del formulario
class Cliente {
  constructor(nombre, correo, mensaje) {
    this.nombre = nombre; // Guarda nombre
    this.correo = correo; // Guarda correo
    this.mensaje = mensaje; // Guarda mensaje
  }

  mostrarDatos() {
    // Retorna HTML con los datos del cliente
    return `
      <h3>Datos del Cliente:</h3>
      <p><strong>Nombre:</strong> ${this.nombre}</p>
      <p><strong>Correo:</strong> ${this.correo}</p>
      <p><strong>Mensaje:</strong> ${this.mensaje}</p>
    `;
  }
}

// Evento para enviar formulario de cliente
const formCliente = document.getElementById('form-cliente');
if (formCliente) {
  formCliente.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita recargar la página

    // Captura valores
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const mensaje = document.getElementById('mensaje').value;

    // Crea objeto Cliente
    const cliente = new Cliente(nombre, correo, mensaje);

    // Muestra en pantalla
    document.getElementById('resultado').innerHTML = cliente.mostrarDatos();
  });
}

// Clase para compras
class Compra {
  constructor(producto, cantidad) {
    this.producto = producto;
    this.cantidad = parseInt(cantidad);
  }

  obtenerPrecioUnitario() {
    // Precios fijos
    switch (this.producto) {
      case 'Lapiz': return 5;
      case 'Impresora': return 900;
      case 'Escritorio': return 1200;
      default: return 0;
    }
  }

  calcularTotal() {
    return this.obtenerPrecioUnitario() * this.cantidad;
  }

  resumenCompra() {
    return `
      <h3>Resumen de Compra</h3>
      <p>Producto: ${this.producto}</p>
      <p>Cantidad: ${this.cantidad}</p>
      <p>Total: Q${this.calcularTotal()}</p>
    `;
  }
}

// Evento para formulario de compras
const formCompra = document.getElementById('form-compra');
if (formCompra) {
  formCompra.addEventListener('submit', function(e) {
    e.preventDefault();

    const producto = document.getElementById('producto').value;
    const cantidad = document.getElementById('cantidad').value;

    const compra = new Compra(producto, cantidad);
    document.getElementById('resumen').innerHTML = compra.resumenCompra();
  });
}
