//Fetch API

async function obtenerEmpleados() {

    //se puede poner el url en una variable
    const archivo = 'empleados.json';

    fetch(archivo)
    .then( resultado => resultado.json())
        // console.log(resultado) // si el estado es 200, la peticio fue correcta
    //hacemos otro then para ver los valores de los datos del archivo json
    .then( datos => {
        //console.log(datos.empleados);
        const {empleados} = datos;
        //console.log(empleados);

        /*
        empleados.forEach(empleado => {
            //console.log(empleado);
            console.log(empleado.id);
            console.log(empleado.nombre);
            console.log(empleado.puesto);

            //si quisieramos mostrarlo en el html
            //document.querySelector('.contenido').textContent = empleado.nombre; */
        })
}


//usandolo con asyn await
async function obtenerEmpleados2() {
    const resultado = await fetch(archivo);
    const datos = await resultado.json();
    console.log(datos);
}
//menos codigo con asyn await que con promises

obtenerEmpleados();