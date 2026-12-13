// Ejercicio 6 (en app.js):
// 1. Copiá tu array "notas" del ejercicio anterior a app.js
// 2. Usá document.getElementById("contenedor-notas") para "agarrar" ese div del HTML
//    y guardalo en una variable, ej: const contenedor = document.getElementById(...)
// 3. Con un for, por cada nota, creá un string HTML como:
//    "<h3>titulo</h3><p>contenido</p>"
//    y agregalo al innerHTML del contenedor.

const notas = [{titulo: "primera tarea", contenido: "contenido de la primera tarea"},
                {titulo: "segunda tarea", contenido: "contenido de la segunda tarea"},
                {titulo: "tercera tarea", contenido: "contenido de la tercera tarea"}
            ]
const contenedor =document.getElementById("contenedor-notas")

for(let i = 0; i < notas.length; i++ ){
    notasdentro = `<h3>${notas[i].titulo}</h3><p>${notas[i].contenido}</p>`
    contenedor.innerHTML += notasdentro   
}