<?php
$valor = $_POST['seleccion'];
if ($valor == 0) {
    echo "Seleccione una opción valida";
} else {
    echo "<h1>LA RESPUESTA ES: </h1>";
    echo "El valor seleccionado es: " . $valor;
}
