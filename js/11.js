//Como unir 2 objetos

//No modificar los datos existentes
const producto = {
    nombreProducto : "Monitor 20 Pulgadas",
    precio : 300,
    disponbile : true
}

const medidas = {
    peso : '1kg',
    medida : '1m'
}

//Ahora existe un Spread Operator - Sirve para objetos y para arreeglos o array
const nuevoProducto = { ...producto, ...medidas };

//asi agarran todos los valores de ambos



