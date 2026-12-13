document.getElementById('year').textContent = new Date().getFullYear();

const publicaciones = [
  {
    fecha: '18 Ago 2026',
    titulo: 'Por qué migramos a Docker',
    resumen: 'Explicamos las razones detrás de nuestra migración de servidores físicos a contenedores.'
  },
  {
    fecha: '10 Ago 2026',
    titulo: 'Nginx vs Apache: ¿cuándo usar cada uno?',
    resumen: 'Un vistazo a las diferencias clave entre ambos servidores web y sus casos de uso ideales.'
  },
  {
    fecha: '02 Ago 2026',
    titulo: 'Volúmenes y persistencia de datos',
    resumen: 'Cómo garantizamos que nuestros datos sobrevivan incluso si un contenedor se reinicia.'
  },
];

const list = document.getElementById('post-list');

publicaciones.forEach(p => {
  const div = document.createElement('article');
  div.className = 'post';
  div.innerHTML = `
    <div class="date">${p.fecha}</div>
    <h2>${p.titulo}</h2>
    <p>${p.resumen}</p>
  `;
  list.appendChild(div);
});

document.getElementById('status-text').textContent =
  `🟢 Servidor Apache activo -${publicaciones.length} publicaciones cargadas`;
