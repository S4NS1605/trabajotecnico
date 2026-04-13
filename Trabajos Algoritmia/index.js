// function esPalindromo(texto) {

//     let limpio = texto
//         .toLowerCase()
//         .normalize("NFD")
//         .replace(/[\u0300-\u036f]/g, "")
//         .replace(/[^a-z0-9]/g, "");

//     let inicio = 0;
//     let fin = limpio.length - 1;
//     while (inicio < fin) {
//         if (limpio[inicio] !== limpio[fin]) {
//             return false; 
//         }
//         inicio++;
//         fin--;
//     }

//     return true; 
// }

// console.log(esPalindromo("anita lava la tina")); 
// console.log(esPalindromo("reconocer"));          
// console.log(esPalindromo("Hola mundo"));       
// console.log(esPalindromo("Amo la paloma"));

// function calcularDescuento(precios, descuento) {
//     if (descuento < 0 || descuento > 100) {
//         return null;
//     }

//     return precios.map(precio => {
//         let conDescuento = precio * (1 - descuento / 100);
        
//         return Number(conDescuento.toFixed(2));
//     });
// }

// console.log(calcularDescuento([100, 200, 350], 10)); 
// console.log(calcularDescuento([100], 150));

function contarPalabras(oracion) {
    const textoLimpio = oracion.toLowerCase()
        .replace(/[¿?¡!,.;]/g, "");

    const palabras = textoLimpio.split(/\s+/).filter(p => p.length > 0);

    const frecuencia = {};
    palabras.forEach(palabra => {
        frecuencia[palabra] = (frecuencia[palabra] || 0) + 1;
    });

    return frecuencia;
}

console.log("Prueba 1:", contarPalabras("Hola mundo, hola a todos."));

console.log("Prueba 2:", contarPalabras("El sol sale, el sol brilla."));

console.log("Prueba 3:", contarPalabras("¿Qué pasa? ¡Pasa algo!"));
