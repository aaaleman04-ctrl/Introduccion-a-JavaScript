//Promises - todas las APIS que estan en JS lo utilizan, como geolocalizacion

//Promise

const usuarioAutenticado = new Promise((resolve, reject) => {
  const auth = true;

  if (auth) {
    resolve("Usuario Autenticado"); //se cumplio la promesa
  } else {
    reject("No se puede iniciar sesion"); //se ejecuta el reject no se cumplio el promise
  }
});

//Para acceder a los valores del promise
usuarioAutenticado
  .then( resultado => console.log(resultado))
  .catch( error  => console.log(error))

// En los Promises existen 3 valores
// Pending: no se ha cumplido pero tampoco se ha rechazado
//Fullfilled : Ya se cumplio
// Rejected : Se ha rechazado o no se cumplio

//Estos son bien comunes cuando se hacen consultas a una API
