

/* Declaración de variables */

let numeroSecreto; /* Variable para almacenar el número secreto generado aleatoriamente */
    let intentosRestantes; /* Variable para llevar el conteo de los intentos restantes del jugador */
    let maxIntentos = 3; /* Variable para definir el número máximo de intentos permitidos */

    
    function iniciarJuego(dificil = false) {
      numeroSecreto = Math.floor(Math.random() * (dificil ? 20 : 10)) + 1;
    intentosRestantes = maxIntentos;
document.getElementById("mensaje").textContent = "";
    document.getElementById("intentos").textContent = "Intentos restantes: " + intentosRestantes
    console.clear();
    console.log("Número secreto generado:", numeroSecreto)
    }

    function verificar() {
    let valor = parseInt(document.getElementById("entrada").value);
    
    if (isNaN(valor)) {
        document.getElementById("mensaje").textContent = "Por favor ingresa un número válido."
        return;
    }

    intentosRestantes--;
    console.log("Intento con número:", valor)

    if (valor === numeroSecreto) {
        document.getElementById("mensaje").textContent = " Correcto, Ganaste"
        console.log("Resultado: Correcto");
} else if (valor < numeroSecreto) {
        document.getElementById("mensaje").textContent = "Demasiado bajo"
        console.log("Resultado: Demasiado bajo");
    } else {
        document.getElementById("mensaje").textContent = "Demasiado alto"
        console.log("Resultado: Demasiado alto")
    }

    document.getElementById("intentos").textContent = "Intentos restantes: " + intentosRestantes

    if (valor === numeroSecreto) {
        console.log("Juego terminado: Ganó el jugador");
    } else if (intentosRestantes === 0) {
        document.getElementById("mensaje").textContent += "  Se acabaron los intentos. ¡Perdiste!"
        console.log("Juego terminado: Perdió el jugador")
    }
    }

    function reiniciar() {
 iniciarJuego();
document.getElementById("entrada").value = ""
 console.log("Juego reiniciado")
 }

/*Inicia el juego al cargar la página*/
 iniciarJuego()

