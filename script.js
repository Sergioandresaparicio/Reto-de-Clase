// Obtener los elementos del HTML por su ID
var inputFila = document.getElementById('fila');
var inputColumna = document.getElementById('columna');
var btnCalcular = document.getElementById('btn-calcular');
var divResultado = document.getElementById('resultado');
var divError = document.getElementById('mensaje-error');


// Agregar el evento click al botón, este codigo se ejecuta al dar click. se define en btnCalcular y el addEventListener es el que da la posibilidad de ejecutar la acción
btnCalcular.addEventListener('click', function() {
    
    // Limpiar resultados anteriores
    divResultado.setHTML = ''; //En teoria esto borra los datos anteriores pero no sirve
    divError.style.display = 'none';
    divError.textContent = '';

    // Leer los valores y convertirlos a números
    var fila = parseInt(inputFila.value); // parseInt convierte una cadena de texto a numero, se usa para evitar errores posibles
    var columna = parseInt(inputColumna.value); // parseInt convierte una cadena de texto a numero, se usa para evitar errores posibles

    // Validar que los datos sean correctos
    if (isNaN(fila) || isNaN(columna)) { // al unsar el Not a Number verificamos que el dato ingresado si sea util para realizar la acción, se hace la validación.
        return;// al cumplirse el if se activa el return y se detiene la ejecucion de la funcion.
    }

    if (fila < 1 || fila > 8 || columna < 1 || columna > 8) { // se verifica que los numeros se encuntren dentro del rango.
        mostrarError("Las coordenadas deben ser entre 1 y 8.");
        return; // al cumplirse el if se activa el return y se detiene la ejecucion de la funcion.
    }

    // Calcular los movimientos posibles
    var movimientos = obtenerMovimientos(fila, columna); // se concatenan los movimientos que se cargaron en el formulario.

    // Mostrar los resultados en pantalla
    if (movimientos.length === 0) {
        divResultado.setHTML = '<p>Sin movimientos posibles</p>'; // se verifica si la longitud es mayor que la establecida anteriormente y de ser negativo se inserta el mensaje.
    } else {
        // Recorrer la lista de movimientos y crear un elemento para cada uno
        for (var i = 0; i < movimientos.length; i++) {
            var mov = movimientos[i];
            var etiqueta = document.createElement('span');
            etiqueta.className = 'casilla';
            etiqueta.textContent = 'F' + mov.f + ' C' + mov.c;
            divResultado.appendChild(etiqueta);
        }
    }
});

// Función auxiliar para mostrar errores
function mostrarError(mensaje) {
    divError.textContent = mensaje;
    divError.style.display = 'block';
}

// Función con la lógica del caballo
function obtenerMovimientos(f, c) {
    var posibles = [];

    // Los 8 movimientos posibles en forma de L
    // [cambioFila, cambioColumna]
    var saltos = [
        [2, 1], [2, -1], [-2, 1], [-2, -1],
        [1, 2], [1, -2], [-1, 2], [-1, -2]
    ];

    // Revisar cada salto
    for (var i = 0; i < saltos.length; i++) {
        var nuevaFila = f + saltos[i][0];
        var nuevaColumna = c + saltos[i][1];

        // Comprobar que no se salga del tablero (1 a 8)
        if (nuevaFila >= 1 && nuevaFila <= 8 && nuevaColumna >= 1 && nuevaColumna <= 8) {
            posibles.push({ f: nuevaFila, c: nuevaColumna });
        }
    }

    return posibles;
}