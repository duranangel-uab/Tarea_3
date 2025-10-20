// Ejercicio 1: Variables con let y const
console.log("=== EJERCICIO 1 ===");
const nombre = "Juan";
let edad = 25;
const ciudad = "Madrid";
console.log(`Nombre: ${nombre}, Edad: ${edad}, Ciudad: ${ciudad}`);

// Ejercicio 2: Diferentes tipos de variables
console.log("\n=== EJERCICIO 2 ===");
let texto = "Hola Mundo";
let numero = 42;
let booleano = true;
let nulo = null;
let indefinido = undefined;
console.log({ texto, numero, booleano, nulo, indefinido });

// Ejercicio 3: Conversiones
console.log("\n=== EJERCICIO 3 ===");
let stringNumerico = "123";
let numeroConvertido = Number(stringNumerico);
let numeroAString = String(456);
console.log(`String a número: ${numeroConvertido}, Tipo: ${typeof numeroConvertido}`);
console.log(`Número a string: ${numeroAString}, Tipo: ${typeof numeroAString}`);

// Ejercicio 4: Calculadora simple
console.log("\n=== EJERCICIO 4 ===");
function calculadora(a, b) {
    console.log(`Suma: ${a + b}`);
    console.log(`Resta: ${a - b}`);
    console.log(`Multiplicación: ${a * b}`);
    console.log(`División: ${a / b}`);
}
calculadora(10, 5);

// Ejercicio 5: Área de un círculo
console.log("\n=== EJERCICIO 5 ===");
function areaCirculo(radio) {
    return Math.PI * radio * radio;
}
console.log(`Área del círculo (radio=5): ${areaCirculo(5).toFixed(2)}`);

// Ejercicio 6: Par o impar
console.log("\n=== EJERCICIO 6 ===");
function parOImpar(numero) {
    return numero % 2 === 0 ? "Par" : "Impar";
}
console.log(`7 es: ${parOImpar(7)}`);
console.log(`8 es: ${parOImpar(8)}`);

// Ejercicio 7: Positivo, negativo o cero
console.log("\n=== EJERCICIO 7 ===");
function verificarNumero(numero) {
    if (numero > 0) return "Positivo";
    if (numero < 0) return "Negativo";
    return "Cero";
}
console.log(`-5 es: ${verificarNumero(-5)}`);
console.log(`0 es: ${verificarNumero(0)}`);
console.log(`10 es: ${verificarNumero(10)}`);

// Ejercicio 8: Mayor de edad
console.log("\n=== EJERCICIO 8 ===");
function esMayorDeEdad(edad) {
    return edad >= 18;
}
console.log(`17 años: ${esMayorDeEdad(17) ? "Mayor" : "Menor"} de edad`);
console.log(`25 años: ${esMayorDeEdad(25) ? "Mayor" : "Menor"} de edad`);

// Ejercicio 9: Día de la semana
console.log("\n=== EJERCICIO 9 ===");
function diaDeLaSemana(numero) {
    const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    return dias[numero - 1] || "Número inválido";
}
console.log(`Día 3: ${diaDeLaSemana(3)}`);
console.log(`Día 7: ${diaDeLaSemana(7)}`);

// Ejercicio 10: Año bisiesto
console.log("\n=== EJERCICIO 10 ===");
function esBisiesto(anio) {
    return (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);
}
console.log(`2024 es bisiesto: ${esBisiesto(2024)}`);
console.log(`2023 es bisiesto: ${esBisiesto(2023)}`);

// Ejercicio 11: Números del 1 al 10
console.log("\n=== EJERCICIO 11 ===");
console.log("Números del 1 al 10:");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Ejercicio 12: Números pares del 0 al 20
console.log("\n=== EJERCICIO 12 ===");
console.log("Números pares del 0 al 20:");
for (let i = 0; i <= 20; i += 2) {
    console.log(i);
}

// Ejercicio 13: Tabla de multiplicar
console.log("\n=== EJERCICIO 13 ===");
function tablaMultiplicar(numero) {
    console.log(`Tabla del ${numero}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}
tablaMultiplicar(5);

// Ejercicio 14: Suma del 1 al 100
console.log("\n=== EJERCICIO 14 ===");
let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma += i;
}
console.log(`Suma del 1 al 100: ${suma}`);

// Ejercicio 15: Triángulo de asteriscos
console.log("\n=== EJERCICIO 15 ===");
function trianguloAsteriscos(filas) {
    for (let i = 1; i <= filas; i++) {
        console.log('*'.repeat(i));
    }
}
trianguloAsteriscos(5);

// Ejercicio 16: Contar vocales
console.log("\n=== EJERCICIO 16 ===");
function contarVocales(palabra) {
    const vocales = palabra.match(/[aeiouáéíóú]/gi);
    return vocales ? vocales.length : 0;
}
console.log(`Vocales en "JavaScript": ${contarVocales("JavaScript")}`);
console.log(`Vocales en "Programación": ${contarVocales("Programación")}`);

// Ejercicio 17: Invertir cadena
console.log("\n=== EJERCICIO 17 ===");
function invertirCadena(texto) {
    return texto.split('').reverse().join('');
}
console.log(`"hola" invertido: ${invertirCadena("hola")}`);
console.log(`"JavaScript" invertido: ${invertirCadena("JavaScript")}`);

// Ejercicio 18: Palíndromo
console.log("\n=== EJERCICIO 18 ===");
function esPalindromo(palabra) {
    const textoLimpio = palabra.toLowerCase().replace(/[^a-z0-9]/g, '');
    return textoLimpio === textoLimpio.split('').reverse().join('');
}
console.log(`"reconocer" es palíndromo: ${esPalindromo("reconocer")}`);
console.log(`"javascript" es palíndromo: ${esPalindromo("javascript")}`);

// Ejercicio 19: Primera letra mayúscula
console.log("\n=== EJERCICIO 19 ===");
function primeraLetraMayuscula(frase) {
    return frase.split(' ')
               .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
               .join(' ');
}
console.log(primeraLetraMayuscula("hola mundo desde javascript"));

// Ejercicio 20: Contar palabras
console.log("\n=== EJERCICIO 20 ===");
function contarPalabras(frase) {
    return frase.trim().split(/\s+/).length;
}
console.log(`Palabras en "JavaScript es genial": ${contarPalabras("JavaScript es genial")}`);

// Ejercicio 21: Mayor y menor de array
console.log("\n=== EJERCICIO 21 ===");
function mayorYMenor(array) {
    const mayor = Math.max(...array);
    const menor = Math.min(...array);
    return { mayor, menor };
}
const numeros = [3, 7, 2, 9, 1, 5];
console.log(`Array: [${numeros}]`);
console.log(`Mayor: ${mayorYMenor(numeros).mayor}, Menor: ${mayorYMenor(numeros).menor}`);

// Ejercicio 22: Suma de array
console.log("\n=== EJERCICIO 22 ===");
function sumaArray(array) {
    return array.reduce((suma, numero) => suma + numero, 0);
}
console.log(`Suma del array [${numeros}]: ${sumaArray(numeros)}`);

// Ejercicio 23: Array con el doble
console.log("\n=== EJERCICIO 23 ===");
function dobleArray(array) {
    return array.map(numero => numero * 2);
}
console.log(`Array original: [${numeros}]`);
console.log(`Array con doble: [${dobleArray(numeros)}]`);

// Ejercicio 24: Eliminar duplicados
console.log("\n=== EJERCICIO 24 ===");
function eliminarDuplicados(array) {
    return [...new Set(array)];
}
const conDuplicados = [1, 2, 2, 3, 4, 4, 5];
console.log(`Array con duplicados: [${conDuplicados}]`);
console.log(`Array sin duplicados: [${eliminarDuplicados(conDuplicados)}]`);

// Ejercicio 25: Ordenar array
console.log("\n=== EJERCICIO 25 ===");
function ordenarArray(array) {
    return array.sort((a, b) => a - b);
}
const desordenado = [5, 2, 8, 1, 9];
console.log(`Array desordenado: [${desordenado}]`);
console.log(`Array ordenado: [${ordenarArray([...desordenado])}]`);

console.log("\n🎉 ¡Todos los ejercicios ejecutados correctamente!");