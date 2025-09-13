//Asincronas
//Async / Await
//La base de todas tecnologias nuevas como ANGULAR, rEACT, vUE, tYPEscript

//ejemplo en los restaurantes con los tiempos de distintas comidas

function descargarNuevosClientes() {
    return new Promise( resolve => {
        console.log('Descargando clientes...')

        setTimeout( () => {
            resolve('Los clientes fueron descargados');
        }, 5000);

    });
}

function descargarUltimosPedidos() {
    return new Promise( resolve => {
        console.log('Descargando pedidos...')

        setTimeout( () => {
            resolve('Los pedidos fueron descargados');
        }, 3000);

    });
}

//solo de ejemplo
setTimeout( function() {

}, 5000); //esta en milisegundos

setInterval( function() {

}, 3000); //cada 3 segundos


//funcion asincrona
//codigo que importa llamado del api y otro que no
async function app() {
     try {
        /*
        const resultado = await descargarNuevosClientes(); //en el promise hay que ponerle await
        const pedidos = await descargarUltimosPedidos();
        console.log(resultado);
        */

        //este es si existen dos llamados independientes, que no ocupan del otro
        const resultado = await Promise.all([descargarNuevosClientes(), descargarUltimosPedidos()]);
        console.log(resultado[0]);
        console.log(resultado[1]);

        //esto es para mejor performance

     } catch(error) {
        console.log(error);
     }
}

app();