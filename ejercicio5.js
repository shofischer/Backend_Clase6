/*Ejercicio 5: Convierte temperaturas como un profesional
Consigna:
Crea un programa interactivo que permita convertir temperaturas de
grados Celsius a Fahrenheit. Este ejercicio te ayudará a practicar el uso
del módulo readline para manejar entradas del usuario y aplicar cálculos
básicos. Además, incluye un mensaje personalizado de bienvenida
configurado a través de variables de entorno.
Requisitos del programa:
1. Usa una variable de entorno llamada WELCOME_MESSAGE para
mostrar un mensaje inicial. Si no se define, usa "¡Bienvenido al
conversor de temperaturas!" por defecto.
2. Usa el módulo readline para solicitar al usuario una temperatura en
grados Celsius.
3. Calcula la conversión a Fahrenheit usando la fórmula:
(Se pueden ayudar buscando como es la fórmula en código en
internet)
4. Muestra el resultado en la consola.
5. Despídete del usuario al final.
Indicaciones:
1. Crea un archivo llamado app.js para el código.
2. Usa dotenv para cargar el mensaje de bienvenida desde el archivo
.env.
3. Configura la interfaz con readline y calcula la conversión.
4. Ejecuta el programa y prueba ingresando diferentes valores de
temperatura.*/

// Paso 1: Importacion el modulo readline
const readline = require('readline')

// Paso 2: Carga de las variables de entorno desde el archivo .env
require('dotenv').config() //importamos y ejecutamos el metodo config

// Paso 3: Establecemos el mensaje de bienvenida usando una variable de entorno
const mensajeBienvenida = process.env.WELCOME_MESSAGE || '¡Bienvenido al conversor de temperaturas!'
console.log(mensajeBienvenida);

// Paso 4: creacion de la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Paso 5: Usamos el metodo question de rl para preguntar la temperatura en Celsius
rl.question('Ingrese la temperatura en grados Celsius: ', (celsius) => {
    // Paso 6: Convertimos la temperatura a Fahrenheit
    const fahrenheit = (celsius * 9/5) + 32;
    console.log(`La temperatura en grados Fahrenheit es: ${fahrenheit}`);
    rl.close();
});

rl.on('close', () => {
    console.log(`Gracias por usar este programa. Adios !`);
    process.exit(0)
})