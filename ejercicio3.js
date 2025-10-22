/*Ejercicio 3: ¡Sumemos dos números!
Consigna:
Tu tarea es escribir un programa interactivo que permita al usuario
ingresar dos números y calcule su suma. Este ejercicio te ayudará a
practicar el uso del módulo readline para leer entradas del usuario en la
consola.
Requisitos del programa:
1. Usa el módulo readline para crear una interfaz interactiva.
2. Pide al usuario que ingrese dos números, uno a la vez.
3. Calcula y muestra la suma de los dos números.
4. Finaliza el programa con un mensaje de agradecimiento.
Indicaciones:
1. Crea un archivo llamado app.js.
2. Usa readline.createInterface para manejar la entrada y salida del
usuario.
3. Utiliza callbacks para procesar las respuestas del usuario.
4. Ejecuta el programa y prueba ingresando diferentes valores.*/

// Paso 1: Importacion el modulo readline
const readline = require('readline')

// Paso 2: creacion de la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Paso 3: Usamos el metodo question de rl para pedir el primer numero
rl.question('Por favor, ingresa el primer numero a sumar: ', (num1) => {
    // Paso 4: Usamos el metodo question de rl para pedir el segundo numero
    rl.question('Por favor, ingresa el segundo numero a sumar: ', (num2) => {
        // Paso 5: Calculamos la suma
        const suma = parseFloat(num1) + parseFloat(num2)
        // Paso 6: Mostramos el resultado
        console.log(`La suma de ${num1} y ${num2} es: ${suma}`)
        // Paso 7: Finalizamos la interfaz
        rl.close()
    })
})