document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('status-text').textContent = 'Servidor Nginx activo';

function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = 'Hora del servidor: ' + now.toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);
