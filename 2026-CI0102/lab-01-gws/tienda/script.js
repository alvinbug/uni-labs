document.getElementById('year').textContent = new Date().getFullYear();

const productos = [
  { nombre: 'Laptop Pro', icono: '💻', precio: '$899' },
  { nombre: 'Mouse Inalámbrico', icono: '🖱️', precio: '$25' },
  { nombre: 'Teclado Mecánico', icono: '⌨️', precio: '$60' },
  { nombre: 'Monitor 24"', icono: '🖥️', precio: '$150' },
  { nombre: 'Audífonos', icono: '🎧', precio: '$45' },
  { nombre: 'Webcam HD', icono: '📷', precio: '$35' },
];

const grid = document.getElementById('product-grid');

productos.forEach(p => {
  const div = document.createElement('div');
  div.className = 'product';
  div.innerHTML = `
    <div class="icon">${p.icono}</div>
    <h3>${p.nombre}</h3>
    <div class="price">${p.precio}</div>
  `;
  grid.appendChild(div);
});

document.getElementById('status-text').textContent =
  `🟢 Servidor Apache activo -${productos.length} productos cargados`;
