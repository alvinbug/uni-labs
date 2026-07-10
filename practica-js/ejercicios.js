// Ejercicio 1: 
// Creá una variable "edad" con tu edad actual.
// Escribí un console.log que diga: "Tengo X años" usando esa variable (no texto fijo).
const edad = 22
console.log(`Tengo ${edad} años`) 
// Ejercicio 2:
// Creá un array llamado "materias" con 3 materias que estés viendo este ciclo.
// Usá un for (o un forEach) para imprimir cada materia en consola.

const materias = ['Programación orientada a eventos', 'Aplicación de métodos y técnicas de instrumentos', 'Gestión de servidores web']
for(let i = 0; i < materias.length; i++){
    console.log(materias[i])
}   

// Ejercicio 3:
// Creá una función llamada "saludarMateria" que reciba un parámetro "materia"
// y haga console.log de: "Estoy viendo: [materia]"
// Probala llamándola con una de tus materias del array anterior.
function saludarMateria(materia){
    console.log(`Estoy viendo: ${materia}`)
}
saludarMateria("Programación orientada a eventos 2")

// Ejercicio 4:
// Una "nota" en la vida real tiene más de un dato: un título y un contenido.
// Creá un objeto llamado "nota1" con dos propiedades: "titulo" y "contenido"
// (inventá el contenido, ej: título "Tarea de JS", contenido "Practicar funciones")
// Después hacé console.log(nota1.titulo) y console.log(nota1.contenido)

const nota1 = {"titulo": "tarea de JS",
        "contenido": "practicar funciones"}
console.log(`Este es el titulo de la tarea: ${nota1.titulo}`); 
console.log(`Esto es el contenido de la tarea: ${nota1.contenido}`);

// Ejercicio 5:
// Creá un array llamado "notas" que contenga 3 objetos como "nota1"
// (cada uno con su propio "titulo" y "contenido", inventá el contenido)

// Después, usando un for o un forEach, recorré el array e imprimí
// cada nota así: "Titulo: [titulo] - Contenido: [contenido]"
const notas = [{titulo: "primera tarea", contenido: "contenido de la primera tarea"},
                {titulo: "segunda tarea", contenido: "contenido de la segunda tarea"},
                {titulo: "tercera tarea", contenido: "contenido de la tercera tarea"}
            ]

for(let i = 0; i < notas.length; i++ ){
    console.log(`Titulo de la nota: ${notas[i].titulo} - Contenido de la nota: ${notas[i].contenido}`);
}


