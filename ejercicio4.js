/*Ejercicio 4: Mensaje de despedida personalizado
Consigna:
Crea un programa interactivo que pregunte al usuario su nombre y lo
use en un mensaje de despedida. Usa variables de entorno para
personalizar el saludo inicial.
Requisitos del programa:
1. Usa una variable de entorno llamada START_MESSAGE para
configurar el saludo inicial.
2. Usa readline para preguntar el nombre del usuario.
3. Despídete del usuario con un mensaje personalizado.*/

// Paso 1: Importacion el modulo readline
const readline = require('readline')

// Paso 2: Carga de las variables de entorno desde el archivo .env
require('dotenv').config() //importamos y ejecutamos el metodo config

// Paso 3: Establecemos el mensaje de inicio usando una variable de entorno
const mensajeInicio = process.env.START_MESSAGE || 'Hola! Bienvenido al programa.'
console.log(mensajeInicio);

// Paso 4: creacion de la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}) 

// Paso 5: Usamos el metodo question de rl para preguntar el nombre del usuario
rl.question('Cual es tu nombre? ', (nombre) => {
    // Paso 6: Despedimos al usuario con un mensaje personalizado
    console.log(`Gracias por usar este programa, ${nombre}. ¡Hasta luego!`);
    rl.close()
})

