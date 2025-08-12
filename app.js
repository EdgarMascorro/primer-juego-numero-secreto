let numeroSecreto = 0;
let intentos = 0;
let listaNumeroGenerado = [];
let numeroMaximo = 10;


//Funcion generica para agregar texto y titulo
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


//Se genera una funcion para darle click al boton de Intentar
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos == 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    
    } else{
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El numero es menor');
        }else{
            asignarTextoElemento('p', 'El numero es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}


//Limpiar numero ingresado
function limpiarCaja() {
   document.querySelector('#valorUsuario').value = '';
   
}
//Se genera funcion para generar un numero secreto
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroGenerado);
    //Verificar si ya se sortiaron todos los numeros
    if (listaNumeroGenerado.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');  
    } else { 
        //Verifica si el numero ya se encuentra en la lista
        if (listaNumeroGenerado.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        }else{
            listaNumeroGenerado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    //Se genera un titulo y un texto usando funcion generica asignandole valores a los elementos de la funcion
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Indica un numero entre 1 y ${numeroMaximo}`);
    //Generar nuevo numero aleatorio
    numeroSecreto = generarNumeroSecreto();
    //Inicializar el numero de intentos
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    // Indicar mensaje de intervalos de numeros
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();